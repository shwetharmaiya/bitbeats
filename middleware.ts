import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { verifyAdminCookieValue, ADMIN_COOKIE_NAME } from "./lib/auth";

function isProtectedPath(pathname: string) {
  if (pathname.startsWith("/studio")) return true;
  // Block publishing if not admin
  if (pathname === "/api/posts") return true;
  return false;
}

export function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl;
  if (!isProtectedPath(pathname)) return NextResponse.next();

  // Allow public read of posts (GET /api/posts)
  if (pathname === "/api/posts" && req.method === "GET") {
    return NextResponse.next();
  }

  const cookie = req.cookies.get(ADMIN_COOKIE_NAME)?.value;
  const ok = verifyAdminCookieValue(cookie);
  if (ok) return NextResponse.next();

  if (pathname.startsWith("/api/")) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const url = req.nextUrl.clone();
  url.pathname = "/login";
  url.searchParams.set("next", pathname);
  return NextResponse.redirect(url);
}

export const config = {
  matcher: ["/studio/:path*", "/api/posts"]
};

