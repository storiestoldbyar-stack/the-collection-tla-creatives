import { NextResponse } from "next/server";
import { SESSION_COOKIE, isValidSessionToken } from "./lib/session";

export const config = {
  matcher: ["/", "/admin/:path*", "/api/admin/:path*"],
};

// Hosts that show the TLA Creatives coming soon page at "/". The Collection
// lives at /the-collection on every host; /admin and /api are unchanged.
const SPLASH_HOSTS = new Set(["tlacreatives.com", "www.tlacreatives.com"]);

export async function proxy(request) {
  const { pathname } = request.nextUrl;

  if (pathname === "/") {
    const host = (request.headers.get("host") || "").split(":")[0].toLowerCase();
    if (SPLASH_HOSTS.has(host)) {
      return NextResponse.rewrite(new URL("/coming-soon", request.url));
    }
    // Any other host (the vercel.app address, previews) opens The Collection.
    return NextResponse.redirect(new URL("/the-collection", request.url), 308);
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
