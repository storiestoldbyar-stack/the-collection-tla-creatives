import { NextResponse } from "next/server";
import { joinMissedFounding, markEmailSent } from "../../../lib/sheetsClient";
import { parseContactFields } from "../../../lib/validateLead";
import { INTEREST_AREAS } from "../../../lib/constants";
import { sendMissedFoundingEmail } from "../../../lib/email";

export async function POST(request) {
  let body;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
  }

  const { error, fields } = parseContactFields(body);
  if (error) {
    return NextResponse.json({ error }, { status: 400 });
  }

  const interestArea = (body.interestArea || "").trim();
  if (interestArea && !INTEREST_AREAS.includes(interestArea)) {
    return NextResponse.json({ error: "Please choose a valid option." }, { status: 400 });
  }

  try {
    const result = await joinMissedFounding({ ...fields, interestArea });

    if (result.status === "duplicate") {
      return NextResponse.json(
        { duplicate: true, message: "You're already on the list. We'll be in touch." },
        { status: 409 }
      );
    }

    if (result.leadId) {
      try {
        await sendMissedFoundingEmail({ ...fields, leadId: result.leadId });
        await markEmailSent(result.leadId);
      } catch (err) {
        console.error("failed to send missed-founding email", err);
      }
    }

    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("missed-founding submission failed", err);
    return NextResponse.json(
      { error: "Something went wrong on our end. Please try again in a moment." },
      { status: 502 }
    );
  }
}
