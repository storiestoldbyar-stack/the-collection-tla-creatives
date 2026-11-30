import { NextResponse } from "next/server";
import { applyForFoundingSeat } from "../../../lib/sheetsClient";
import { createFoundingCheckoutSession } from "../../../lib/stripeClient";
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

  const workStatement = (body.workStatement || "").trim();
  const agreedToTerms = body.agreedToTerms === true;

  if (!workStatement) {
    return NextResponse.json(
      { error: "Please tell us about your work and why you want to join." },
      { status: 400 }
    );
  }

  if (!agreedToTerms) {
    return NextResponse.json(
      { error: "Please confirm you understand the seat-hold and refund terms." },
      { status: 400 }
    );
  }

  try {
    const result = await applyForFoundingSeat({ ...fields, workStatement });

    if (result.error === "full") {
      return NextResponse.json({ full: true }, { status: 200 });
    }

    if (result.status === "duplicate") {
      return NextResponse.json(
        {
          duplicate: true,
          message: "You've already applied for a founding seat. We'll be in touch.",
        },
        { status: 409 }
      );
    }

    const session = await createFoundingCheckoutSession({
      leadId: result.leadId,
      email: fields.email,
      firstName: fields.firstName,
      lastName: fields.lastName,
    });

    return NextResponse.json({ url: session.url });
  } catch (err) {
    console.error("founding application failed", err);
    return NextResponse.json(
      { error: "Something went wrong on our end. Please try again in a moment." },
      { status: 502 }
    );
  }
}
