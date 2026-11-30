import { NextResponse } from "next/server";
import { joinWaitlist } from "../../../lib/sheetsClient";
import { parseContactFields } from "../../../lib/validateLead";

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

  try {
    const result = await joinWaitlist(fields);

    if (result.status === "duplicate") {
      return NextResponse.json(
        { duplicate: true, message: "You're already on the list. We'll be in touch." },
        { status: 409 }
      );
    }

    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("waitlist submission failed", err);
    return NextResponse.json(
      { error: "Something went wrong on our end. Please try again in a moment." },
      { status: 502 }
    );
  }
}
