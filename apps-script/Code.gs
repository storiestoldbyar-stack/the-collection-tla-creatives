// Google Apps Script backend for The Collection's leads (waitlist, founding
// seats, and the missed-founding funnel). Deploy bound to a Google Sheet as
// a Web App (see apps-script/README.md).

var SHEET_NAME = "Leads";
var DEFAULT_TOTAL_SEATS = 12;

// Statuses that represent a seat that has actually been paid for — a seat
// only comes free again via the manual seat adjustment (e.g. once a refund
// for a declined applicant has actually been processed).
var SEAT_CONSUMING_STATUSES = ["founding_paid", "founding_approved", "founding_declined"];

var COLUMNS = [
  "leadId",
  "createdAt",
  "status", // waitlist | founding_applicant | founding_paid | founding_approved | founding_declined | missed_founding
  "firstName",
  "lastName",
  "email",
  "phone",
  "cityState",
  "discipline",
  "disciplineOther",
  "portfolioLink",
  "referralCode",
  "howHeard",
  "emailOptIn",
  "workStatement", // founding applicants only
  "interestArea", // missed_founding sign-ups only
  "paidAt",
  "refundFlag",
  "emailSentAt",
  "stripeSessionId",
];

function getSheet_() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sheet = ss.getSheetByName(SHEET_NAME);
  if (!sheet) {
    sheet = ss.insertSheet(SHEET_NAME);
  }
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(COLUMNS);
  }
  return sheet;
}

function jsonOutput_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(
    ContentService.MimeType.JSON
  );
}

function colIndex_(key) {
  return COLUMNS.indexOf(key) + 1; // 1-based
}

function checkSecret_(body) {
  var secret = PropertiesService.getScriptProperties().getProperty("ADMIN_SECRET");
  return !!secret && body.secret === secret;
}

function doPost(e) {
  try {
    var body = JSON.parse(e.postData.contents || "{}");
    var action = body.action;

    switch (action) {
      case "join":
        return jsonOutput_(handleJoin_(body));
      case "founding_apply":
        return jsonOutput_(handleFoundingApply_(body));
      case "missed_founding":
        return jsonOutput_(handleMissedFounding_(body));
      case "mark_paid":
        return jsonOutput_(handleMarkPaid_(body));
      case "get_seats":
        return jsonOutput_(getSeatsInfo_());
      case "list":
        return jsonOutput_(handleList_(body));
      case "set_status":
        return jsonOutput_(handleSetStatus_(body));
      case "adjust_seats":
        return jsonOutput_(handleAdjustSeats_(body));
      case "mark_email_sent":
        return jsonOutput_(handleMarkEmailSent_(body));
      case "inquiry":
        return jsonOutput_(handleInquiry_(body));
      default:
        return jsonOutput_({ error: "Unknown action." });
    }
  } catch (err) {
    return jsonOutput_({ error: String(err && err.message ? err.message : err) });
  }
}

// ---------- helpers shared by write actions ----------

function findEmailMatches_(sheet, email, statuses) {
  var lastRow = sheet.getLastRow();
  if (lastRow < 2) return [];
  var emailCol = colIndex_("email");
  var statusCol = colIndex_("status");
  var values = sheet.getRange(2, 1, lastRow - 1, COLUMNS.length).getValues();
  var matches = [];
  values.forEach(function (row) {
    var rowEmail = String(row[emailCol - 1] || "").trim().toLowerCase();
    var rowStatus = String(row[statusCol - 1] || "");
    if (rowEmail === email && statuses.indexOf(rowStatus) !== -1) {
      matches.push(row);
    }
  });
  return matches;
}

function appendLeadRow_(fields) {
  var sheet = getSheet_();
  var leadId = Utilities.getUuid();
  var row = COLUMNS.map(function (key) {
    if (key === "leadId") return leadId;
    if (key === "createdAt") return new Date().toISOString();
    if (key === "email") return fields.email || "";
    var value = fields[key];
    if (value === undefined || value === null) return "";
    return value;
  });
  sheet.appendRow(row);
  return leadId;
}

// ---------- plain waitlist ----------

function handleJoin_(body) {
  var lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    var sheet = getSheet_();
    var email = String(body.email || "").trim().toLowerCase();
    if (!email) return { error: "Email is required." };

    if (findEmailMatches_(sheet, email, ["waitlist"]).length > 0) {
      return { status: "duplicate" };
    }

    appendLeadRow_({
      status: "waitlist",
      firstName: body.firstName,
      lastName: body.lastName,
      email: body.email,
      phone: body.phone,
      cityState: body.cityState,
      discipline: body.discipline,
      disciplineOther: body.disciplineOther,
      portfolioLink: body.portfolioLink,
      referralCode: body.referralCode,
      howHeard: body.howHeard,
      emailOptIn: body.emailOptIn,
    });
    return { status: "ok" };
  } finally {
    lock.releaseLock();
  }
}

// ---------- missed-founding funnel ----------

function handleMissedFounding_(body) {
  var lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    var sheet = getSheet_();
    var email = String(body.email || "").trim().toLowerCase();
    if (!email) return { error: "Email is required." };

    if (findEmailMatches_(sheet, email, ["missed_founding"]).length > 0) {
      return { status: "duplicate" };
    }

    var leadId = appendLeadRow_({
      status: "missed_founding",
      firstName: body.firstName,
      lastName: body.lastName,
      email: body.email,
      phone: body.phone,
      cityState: body.cityState,
      discipline: body.discipline,
      disciplineOther: body.disciplineOther,
      portfolioLink: body.portfolioLink,
      referralCode: body.referralCode,
      howHeard: body.howHeard,
      emailOptIn: body.emailOptIn,
      interestArea: body.interestArea,
    });
    return { status: "ok", leadId: leadId };
  } finally {
    lock.releaseLock();
  }
}

// ---------- founding seats ----------

function getTotalSeats_() {
  var props = PropertiesService.getScriptProperties();
  var val = parseInt(props.getProperty("TOTAL_SEATS"), 10);
  return isNaN(val) ? DEFAULT_TOTAL_SEATS : val;
}

function getSeatAdjustment_() {
  var props = PropertiesService.getScriptProperties();
  var val = parseInt(props.getProperty("SEAT_ADJUSTMENT"), 10);
  return isNaN(val) ? 0 : val;
}

function countByStatus_(sheet) {
  var lastRow = sheet.getLastRow();
  var counts = {};
  if (lastRow < 2) return counts;
  var statusCol = colIndex_("status");
  var values = sheet.getRange(2, statusCol, lastRow - 1, 1).getValues();
  values.forEach(function (r) {
    var status = String(r[0] || "unknown");
    counts[status] = (counts[status] || 0) + 1;
  });
  return counts;
}

function getSeatsInfo_() {
  var sheet = getSheet_();
  var counts = countByStatus_(sheet);
  var taken = SEAT_CONSUMING_STATUSES.reduce(function (sum, key) {
    return sum + (counts[key] || 0);
  }, 0);
  var total = getTotalSeats_();
  var adjustment = getSeatAdjustment_();
  var seatsLeft = Math.max(0, Math.min(total, total - taken + adjustment));
  return {
    totalSeats: total,
    seatsLeft: seatsLeft,
    isFull: seatsLeft <= 0,
    adjustment: adjustment,
    counts: counts,
  };
}

function handleFoundingApply_(body) {
  var lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    var sheet = getSheet_();
    var email = String(body.email || "").trim().toLowerCase();
    if (!email) return { error: "Email is required." };

    // Already paid (or further along) for a founding seat — a real duplicate.
    var paidOrBeyond = findEmailMatches_(sheet, email, [
      "founding_paid",
      "founding_approved",
      "founding_declined",
    ]);
    if (paidOrBeyond.length > 0) {
      return { status: "duplicate" };
    }

    var seats = getSeatsInfo_();
    if (seats.isFull) {
      return { error: "full" };
    }

    var applicantFields = {
      firstName: body.firstName,
      lastName: body.lastName,
      email: body.email,
      phone: body.phone,
      cityState: body.cityState,
      discipline: body.discipline,
      disciplineOther: body.disciplineOther,
      portfolioLink: body.portfolioLink,
      referralCode: body.referralCode,
      howHeard: body.howHeard,
      emailOptIn: body.emailOptIn,
      workStatement: body.workStatement,
    };

    // An unpaid application already exists (e.g. they started Stripe
    // checkout but didn't finish, or it failed) — resume it with the same
    // leadId instead of creating a duplicate row or blocking them outright.
    var pending = findEmailMatches_(sheet, email, ["founding_applicant"]);
    if (pending.length > 0) {
      var leadIdCol = colIndex_("leadId");
      var existingLeadId = pending[0][leadIdCol - 1];
      var rowIndex = findRowIndexByLeadId_(sheet, existingLeadId);
      if (rowIndex !== -1) {
        Object.keys(applicantFields).forEach(function (key) {
          var value = applicantFields[key];
          if (value !== undefined && value !== null) {
            sheet.getRange(rowIndex, colIndex_(key)).setValue(value);
          }
        });
      }
      return { status: "ok", leadId: existingLeadId };
    }

    applicantFields.status = "founding_applicant";
    var leadId = appendLeadRow_(applicantFields);

    return { status: "ok", leadId: leadId };
  } finally {
    lock.releaseLock();
  }
}

function findRowIndexByLeadId_(sheet, leadId) {
  var lastRow = sheet.getLastRow();
  if (lastRow < 2) return -1;
  var leadCol = colIndex_("leadId");
  var values = sheet.getRange(2, leadCol, lastRow - 1, 1).getValues();
  for (var i = 0; i < values.length; i++) {
    if (String(values[i][0]) === String(leadId)) {
      return i + 2; // actual sheet row (1-based, header is row 1)
    }
  }
  return -1;
}

function rowToObject_(sheet, rowIndex) {
  var values = sheet.getRange(rowIndex, 1, 1, COLUMNS.length).getValues()[0];
  var obj = {};
  COLUMNS.forEach(function (key, i) {
    obj[key] = values[i];
  });
  return obj;
}

function handleMarkPaid_(body) {
  if (!checkSecret_(body)) return { error: "Unauthorized." };

  var lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    var sheet = getSheet_();
    var rowIndex = findRowIndexByLeadId_(sheet, body.leadId);
    if (rowIndex === -1) return { error: "not_found" };

    var statusCol = colIndex_("status");
    var currentStatus = sheet.getRange(rowIndex, statusCol).getValue();

    if (SEAT_CONSUMING_STATUSES.indexOf(currentStatus) !== -1) {
      return { status: "already", row: rowToObject_(sheet, rowIndex) };
    }

    sheet.getRange(rowIndex, statusCol).setValue("founding_paid");
    sheet.getRange(rowIndex, colIndex_("paidAt")).setValue(new Date().toISOString());
    if (body.stripeSessionId) {
      sheet.getRange(rowIndex, colIndex_("stripeSessionId")).setValue(body.stripeSessionId);
    }

    return { status: "ok", row: rowToObject_(sheet, rowIndex) };
  } finally {
    lock.releaseLock();
  }
}

function handleSetStatus_(body) {
  if (!checkSecret_(body)) return { error: "Unauthorized." };

  var allowed = ["founding_approved", "founding_declined"];
  if (allowed.indexOf(body.status) === -1) {
    return { error: "Invalid status." };
  }

  var lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    var sheet = getSheet_();
    var rowIndex = findRowIndexByLeadId_(sheet, body.leadId);
    if (rowIndex === -1) return { error: "not_found" };

    sheet.getRange(rowIndex, colIndex_("status")).setValue(body.status);
    if (body.status === "founding_declined") {
      sheet.getRange(rowIndex, colIndex_("refundFlag")).setValue(true);
    }

    return { status: "ok", row: rowToObject_(sheet, rowIndex) };
  } finally {
    lock.releaseLock();
  }
}

function handleAdjustSeats_(body) {
  if (!checkSecret_(body)) return { error: "Unauthorized." };

  var delta = parseInt(body.delta, 10);
  if (isNaN(delta)) return { error: "Invalid delta." };

  var lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    var props = PropertiesService.getScriptProperties();
    var current = getSeatAdjustment_();
    var next = current + delta;
    props.setProperty("SEAT_ADJUSTMENT", String(next));
    return getSeatsInfo_();
  } finally {
    lock.releaseLock();
  }
}

function handleMarkEmailSent_(body) {
  if (!checkSecret_(body)) return { error: "Unauthorized." };

  var lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    var sheet = getSheet_();
    var rowIndex = findRowIndexByLeadId_(sheet, body.leadId);
    if (rowIndex === -1) return { error: "not_found" };

    var cell = sheet.getRange(rowIndex, colIndex_("emailSentAt"));
    if (!cell.getValue()) {
      cell.setValue(new Date().toISOString());
    }
    return { status: "ok" };
  } finally {
    lock.releaseLock();
  }
}

// ---------- admin list / mark email sent ----------

function handleList_(body) {
  if (!checkSecret_(body)) return { error: "Unauthorized." };

  var sheet = getSheet_();
  var lastRow = sheet.getLastRow();
  var rows = [];
  if (lastRow >= 2) {
    var values = sheet.getRange(2, 1, lastRow - 1, COLUMNS.length).getValues();
    rows = values.map(function (r) {
      var obj = {};
      COLUMNS.forEach(function (key, i) {
        obj[key] = r[i];
      });
      return obj;
    });
  }

  var seats = getSeatsInfo_();
  return {
    rows: rows,
    seatsLeft: seats.seatsLeft,
    totalSeats: seats.totalSeats,
    isFull: seats.isFull,
    adjustment: seats.adjustment,
    counts: seats.counts,
  };
}

// ---------- TLA Creatives inquiries (tlacreatives.com coming soon page) ----------

var INQUIRY_SHEET_NAME = "Inquiries";
var INQUIRY_COLUMNS = [
  "createdAt",
  "name",
  "email",
  "phone",
  "services",
  "timeline",
  "message",
  "status", // new | replied | booked | closed (update by hand)
  "owner", // who on the team is replying
];

function getInquirySheet_() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sheet = ss.getSheetByName(INQUIRY_SHEET_NAME);
  if (!sheet) {
    sheet = ss.insertSheet(INQUIRY_SHEET_NAME);
  }
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(INQUIRY_COLUMNS);
  }
  return sheet;
}

// Keeps a visitor's text from being read as a spreadsheet formula.
function plainCell_(value) {
  var text = String(value || "");
  return /^[=+\-@]/.test(text) ? "'" + text : text;
}

function handleInquiry_(body) {
  var lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    var sheet = getInquirySheet_();
    sheet.appendRow([
      body.createdAt || new Date().toISOString(),
      plainCell_(body.name || ""),
      plainCell_(body.email || ""),
      plainCell_(body.phone || ""),
      plainCell_((body.services || []).join(", ")),
      plainCell_(body.timeline || ""),
      plainCell_(body.message || ""),
      "new",
      "",
    ]);
    return { status: "ok" };
  } finally {
    lock.releaseLock();
  }
}
