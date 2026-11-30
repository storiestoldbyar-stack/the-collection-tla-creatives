import { NextResponse } from "next/server";
import { SESSION_COOKIE, isValidSessionToken } from "./lib/session";

export const config = {
  matcher: ["/admin/:path*", "/api/admin/:path*"],
};

export async function proxy(request) {
  const { pathname } = request.nextUrl;

  const isPublic =
    pathname === "/admin/login" || pathname === "/api/admin/login";

  if (isPublic) {
    return NextResponse.next();
  }

  const token = request.cookies.get(SESSION_COOKIE)?.value;
  const valid = await isValidSessionToken(token, process.env.SESSION_SECRET);

  if (valid) {
    return NextResponse.next();
  }

  if (pathname.startsWith("/api/")) {
    return NextResponse.json({ error: "Not authenticated." }, { status: 401 });
  }

  const loginUrl = new URL("/admin/login", request.url);
  return NextResponse.redirect(loginUrl);
}
