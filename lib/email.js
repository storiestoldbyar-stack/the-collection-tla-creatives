import { Resend } from "resend";

function getSiteUrl() {
  return (process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000").replace(/\/$/, "");
}

function getFrom() {
  return process.env.EMAIL_FROM || "hello@tlacreatives.com";
}

let resendInstance = null;

function getResend() {
  if (!process.env.RESEND_API_KEY) {
    throw new Error("RESEND_API_KEY is not set. Transactional emails can't be sent without it.");
  }
  if (!resendInstance) {
    resendInstance = new Resend(process.env.RESEND_API_KEY);
  }
  return resendInstance;
}

function wrapEmail({ heading, bodyHtml, eyebrow = "The Collection by TLA Creatives" }) {
  return `
  <div style="background:#fbf8f3;padding:32px 16px;font-family:Georgia,'Times New Roman',serif;color:#2a1a15;">
    <div style="max-width:480px;margin:0 auto;background:#ffffff;border:1px solid #8a611a;padding:32px 28px;">
      <p style="font-size:11px;letter-spacing:2px;text-transform:uppercase;color:#8a611a;margin:0 0 20px;">
        ${eyebrow}
      </p>
      <h1 style="font-size:22px;line-height:1.35;margin:0 0 20px;text-transform:uppercase;letter-spacing:0.5px;">
        ${heading}
      </h1>
      ${bodyHtml}
      <hr style="border:none;border-top:1px solid #8a611a;margin:28px 0 16px;" />
      <p style="font-size:13px;color:#2a1a15;margin:0;">
        TLA Creatives at The Local Archive, 118 W. Columbia St., Suite 201, Fort Wayne, IN
      </p>
    </div>
  </div>`;
}

export async function sendFoundingSeatHeldEmail(row) {
  const resend = getResend();
  const firstName = row.firstName || "there";

  const html = wrapEmail({
    heading: "Your founding seat is held",
    bodyHtml: `
      <p style="font-size:16px;line-height:1.7;margin:0 0 16px;">Hi ${firstName},</p>
      <p style="font-size:16px;line-height:1.7;margin:0 0 16px;">
        Your $50 founding seat hold went through. We'll review your application
        and email you within <strong>3 business days</strong>.
      </p>
      <p style="font-size:16px;line-height:1.7;margin:0 0 16px;">
        If you're approved, the remaining $450 is due January 1, or we can set
        up a monthly payment plan with you directly. If we're not able to
        approve you, your $50 is refunded in full.
      </p>
      <p style="font-size:16px;line-height:1.7;margin:0;">
        TLA Creatives
      </p>
    `,
  });

  return resend.emails.send({
    from: getFrom(),
    to: row.email,
    subject: "Your founding seat is held",
    html,
  });
}

export async function sendMissedFoundingEmail(row) {
  const resend = getResend();
  const firstName = row.firstName || "there";
  const siteUrl = getSiteUrl();

  const html = wrapEmail({
    heading: "You're on the list",
    bodyHtml: `
      <p style="font-size:16px;line-height:1.7;margin:0 0 16px;">Hi ${firstName},</p>
      <p style="font-size:16px;line-height:1.7;margin:0 0 20px;">
        All 12 founding seats are filled, and you can still be part of The
        Collection. We'll reach out about regular membership, along with every
        member event and offer. A few ways to stay close in the meantime:
      </p>
      <p style="font-size:16px;line-height:1.7;margin:0 0 14px;">
        <strong>Regular membership:</strong> $600 a year. Join the
        waitlist and we'll reach out when you can apply.<br />
        <a href="${siteUrl}/the-collection/waitlist" style="color:#8a611a;">${siteUrl}/the-collection/waitlist</a>
      </p>
      <p style="font-size:16px;line-height:1.7;margin:0 0 14px;">
        <strong>Compete in Bright Winter:</strong> a one-night team
        competition on Feb 19, 2027. Every named team member gets a
        complimentary 1-month Collection trial.<br />
        <a href="${siteUrl}/bright-winter" style="color:#8a611a;">${siteUrl}/bright-winter</a>
      </p>
      <p style="font-size:16px;line-height:1.7;margin:0;">
        <strong>Follow along:</strong>
        <a href="https://www.instagram.com/tla.creatives/" style="color:#8a611a;">@tla.creatives</a>
        on Instagram.
      </p>
    `,
  });

  return resend.emails.send({
    from: getFrom(),
    to: row.email,
    subject: "You're on the list",
    html,
  });
}

function escapeHtml(value) {
  return String(value || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function getInquiryTo() {
  return process.env.INQUIRY_TO || "hello@tlacreatives.com";
}

function firstNameOf(name) {
  return String(name || "").trim().split(/\s+/)[0] || "there";
}

// Goes to the team inbox. Reply-To is the sender, so hitting Reply in the
// inbox answers them directly.
export async function sendInquiryNotification(entry) {
  const resend = getResend();
  const rows = [
    ["Name", entry.name],
    ["Email", entry.email],
    ["Phone", entry.phone || "Not given"],
    ["Interested in", entry.services.length ? entry.services.join(", ") : "Not given"],
    ["Timeline", entry.timeline || "Not given"],
  ]
    .map(
      ([k, v]) =>
        `<tr><td style="padding:4px 12px 4px 0;font-weight:bold;vertical-align:top;">${k}</td><td style="padding:4px 0;">${escapeHtml(v)}</td></tr>`
    )
    .join("");

  const html = `
  <div style="font-family:Georgia,'Times New Roman',serif;color:#2a1a15;font-size:16px;line-height:1.6;">
    <p style="margin:0 0 12px;">New inquiry from tlacreatives.com. Reply to this email to answer ${escapeHtml(firstNameOf(entry.name))} directly. They were told to expect a personal reply within 2 business days.</p>
    <table style="border-collapse:collapse;margin:0 0 16px;">${rows}</table>
    <p style="margin:0 0 6px;font-weight:bold;">Their note</p>
    <p style="margin:0;white-space:pre-wrap;">${escapeHtml(entry.message)}</p>
  </div>`;

  return resend.emails.send({
    from: getFrom(),
    to: getInquiryTo(),
    replyTo: entry.email,
    subject: `New TLA Creatives inquiry: ${entry.name}`,
    html,
  });
}

export async function sendInquiryAutoReply(entry) {
  const resend = getResend();
  const html = wrapEmail({
    eyebrow: "TLA Creatives",
    heading: "Your note is with a real person",
    bodyHtml: `
      <p style="font-size:16px;line-height:1.7;margin:0 0 16px;">Hi ${escapeHtml(firstNameOf(entry.name))},</p>
      <p style="font-size:16px;line-height:1.7;margin:0 0 16px;">
        Thanks for reaching out to TLA Creatives. Your message is with our
        team now, not a bot. Expect a personal reply from us within
        <strong>2 business days</strong>.
      </p>
      <p style="font-size:16px;line-height:1.7;margin:0 0 16px;">
        If you think of anything to add, just reply to this email.
      </p>
      <p style="font-size:16px;line-height:1.7;margin:0;">TLA Creatives</p>
    `,
  });

  return resend.emails.send({
    from: getFrom(),
    to: entry.email,
    replyTo: getInquiryTo(),
    subject: "We got your note",
    html,
  });
}
