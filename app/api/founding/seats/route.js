import { NextResponse } from "next/server";
import { getSeats } from "../../../../lib/sheetsClient";

export async function GET() {
  try {
    const data = await getSeats();
    return NextResponse.json(data);
  } catch (err) {
    console.error("get seats failed", err);
    // Fail open with the full total rather than breaking the homepage.
    return NextResponse.json({ totalSeats: 12, seatsLeft: 12, isFull: false });
  }
}
