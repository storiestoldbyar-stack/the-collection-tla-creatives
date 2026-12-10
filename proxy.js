import { NextResponse } from "next/server";
import { SESSION_COOKIE, isValidSessionToken } from "./lib/session";

export const config = {
  matcher: ["/", "/admin/:path*", "/api/admin/:path*"],
};

// Hosts that show the TLA Creatives coming soon page at "/". Everything else
// (The Collection pages, /admin, /api) still works on those hosts.
const SPLASH_HOSTS = new Set(["tlacreatives.com", "www.tlacreatives.com"]);

export async function proxy(request) {
  const { pathname } = request.nextUrl;

  if (pathname === "/") {
    const host = (request.headers.get("host") || "").split(":")[0].toLowerCase();
    if (SPLASH_HOSTS.has(host)) {
      return NextResponse.rewrite(new URL("/coming-soon", request.url));
    }
    return NextResponse.next();
  }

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
