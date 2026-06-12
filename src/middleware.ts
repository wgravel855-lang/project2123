import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { SESSION_COOKIE } from "@/lib/auth";

// Gate the app shell. Demo: presence of the session cookie is enough.
const PROTECTED = ["/dashboard", "/opportunities", "/analyzer", "/marketing", "/competitors", "/trends", "/alerts", "/settings"];

export function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl;
  const isProtected = PROTECTED.some((p) => pathname === p || pathname.startsWith(p + "/"));
  if (!isProtected) return NextResponse.next();

  const session = req.cookies.get(SESSION_COOKIE)?.value;
  if (!session) {
    const url = req.nextUrl.clone();
    url.pathname = "/login";
    url.searchParams.set("next", pathname);
    return NextResponse.redirect(url);
  }
  return NextResponse.next();
}

export const config = {
  matcher: ["/dashboard/:path*", "/opportunities/:path*", "/analyzer/:path*", "/marketing/:path*", "/competitors/:path*", "/trends/:path*", "/alerts/:path*", "/settings/:path*"],
};
