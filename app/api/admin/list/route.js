import { NextResponse } from "next/server";
import { listLeads } from "../../../../lib/sheetsClient";

export async function GET() {
  try {
    const data = await listLeads();
    return NextResponse.json(data);
  } catch (err) {
    console.error("admin list failed", err);
    return NextResponse.json(
      { error: "Could not load the leads. Check APPS_SCRIPT_URL / APPS_SCRIPT_SECRET." },
      { status: 502 }
    );
  }
}
