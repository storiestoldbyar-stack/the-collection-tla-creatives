const APPS_SCRIPT_URL = process.env.APPS_SCRIPT_URL;
const APPS_SCRIPT_SECRET = process.env.APPS_SCRIPT_SECRET;

async function callAppsScript(payload) {
  if (!APPS_SCRIPT_URL) {
    throw new Error(
      "APPS_SCRIPT_URL is not set. See apps-script/README.md to deploy the Google Sheet backend and add it to your .env.local."
    );
  }

  const res = await fetch(APPS_SCRIPT_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
    redirect: "follow",
    cache: "no-store",
  });

  if (!res.ok) {
    throw new Error(`Apps Script request failed with status ${res.status}`);
  }

  const data = await res.json();
  if (data.error) {
    throw new Error(data.error);
  }
  return data;
}

export function joinWaitlist(entry) {
  return callAppsScript({ action: "join", ...entry });
}

export function joinMissedFounding(entry) {
  return callAppsScript({ action: "missed_founding", ...entry });
}

export function applyForFoundingSeat(entry) {
  return callAppsScript({ action: "founding_apply", ...entry });
}

export function getSeats() {
  return callAppsScript({ action: "get_seats" });
}

export function listLeads() {
  return callAppsScript({ action: "list", secret: APPS_SCRIPT_SECRET });
}

export function markLeadPaid(leadId, stripeSessionId) {
  return callAppsScript({
    action: "mark_paid",
    secret: APPS_SCRIPT_SECRET,
    leadId,
    stripeSessionId,
  });
}

export function setLeadStatus(leadId, status) {
  return callAppsScript({
    action: "set_status",
    secret: APPS_SCRIPT_SECRET,
    leadId,
    status,
  });
}

export function adjustSeats(delta) {
  return callAppsScript({
    action: "adjust_seats",
    secret: APPS_SCRIPT_SECRET,
    delta,
  });
}

export function markEmailSent(leadId) {
  return callAppsScript({
    action: "mark_email_sent",
    secret: APPS_SCRIPT_SECRET,
    leadId,
  });
}

export function logInquiry(entry) {
  return callAppsScript({ action: "inquiry", ...entry });
}
