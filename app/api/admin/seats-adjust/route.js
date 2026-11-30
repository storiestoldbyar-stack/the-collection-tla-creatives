import { NextResponse } from "next/server";
import { adjustSeats } from "../../../../lib/sheetsClient";

export async function POST(request) {
  let body;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
  }

  const delta = Number(body.delta);
  if (![1, -1].includes(delta)) {
    return NextResponse.json({ error: "Invalid delta." }, { status: 400 });
  }

  try {
    const result = await adjustSeats(delta);
    return NextResponse.json(result);
  } catch (err) {
    console.error("admin seat adjust failed", err);
    return NextResponse.json({ error: "Could not adjust seats." }, { status: 502 });
  }
}
