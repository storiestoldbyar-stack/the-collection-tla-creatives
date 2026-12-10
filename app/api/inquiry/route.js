import { NextResponse } from "next/server";
import { parseInquiry } from "../../../lib/inquiry";
import { logInquiry } from "../../../lib/sheetsClient";
import { sendInquiryNotification, sendInquiryAutoReply } from "../../../lib/email";

// An inquiry counts as received when a person on the team has it: either the
// notification email went out or the row landed in the Google Sheet. The
// auto-reply to the sender is best-effort.
export async function POST(request) {
  let body;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
  }

  const { error, fields, isBot } = parseInquiry(body);
  if (error) {
    return NextResponse.json({ error }, { status: 400 });
  }
  if (isBot) {
    return NextResponse.json({ ok: true });
  }

  const entry = { ...fields, createdAt: new Date().toISOString() };

  const [sheet, notify] = await Promise.allSettled([
    logInquiry(entry),
    sendInquiryNotification(entry),
  ]);

  if (sheet.status === "rejected") console.error("inquiry: sheet log failed", sheet.reason);
  if (notify.status === "rejected") console.error("inquiry: notification failed", notify.reason);

  if (sheet.status === "rejected" && notify.status === "rejected") {
    return NextResponse.json(
      {
        error:
          "Something went wrong on our end and your note didn't go through. Please email hello@tlacreatives.com directly.",
      },
      { status: 502 }
    );
  }

  try {
    await sendInquiryAutoReply(entry);
  } catch (err) {
    console.error("inquiry: auto-reply failed", err);
  }

  return NextResponse.json({ ok: true });
}
