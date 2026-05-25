import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

const protectedPaths = ["/dashboard", "/reviews", "/analytics", "/settings"];

export function middleware(request: NextRequest) {
  const token = request.cookies.get("session_token");
  const isProtected = protectedPaths.some((path) => request.nextUrl.pathname.startsWith(path));

  if (!token && isProtected) {
    return NextResponse.redirect(new URL("/auth/login", request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/dashboard/:path*", "/reviews/:path*", "/analytics/:path*", "/settings/:path*"]
};

