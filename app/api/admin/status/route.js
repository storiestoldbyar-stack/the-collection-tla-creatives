import { NextResponse } from "next/server";
import { setLeadStatus } from "../../../../lib/sheetsClient";

const ALLOWED = ["founding_approved", "founding_declined"];

export async function POST(request) {
  let body;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
  }

  const { leadId, status } = body;

  if (!leadId || !ALLOWED.includes(status)) {
    return NextResponse.json({ error: "Invalid leadId or status." }, { status: 400 });
  }

  try {
    const result = await setLeadStatus(leadId, status);
    return NextResponse.json(result);
  } catch (err) {
    console.error("admin set status failed", err);
    return NextResponse.json({ error: "Could not update this lead." }, { status: 502 });
  }
}
