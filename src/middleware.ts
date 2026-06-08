import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export async function middleware(request: NextRequest) {
  const sessionToken = request.cookies.get("better-auth.session_token") || request.cookies.get("__secure-better-auth.session_token");
  const hasSession = !!sessionToken?.value;

  const { pathname } = request.nextUrl;
  
  // Routes that require authentication
  const protectedRoutes = ["/dashboard", "/generate", "/history", "/project", "/settings"];
  const isProtected = protectedRoutes.some((route) => pathname.startsWith(route));

  // Auth pages (login, register)
  const isAuthPage = pathname === "/login" || pathname === "/register";

  if (isProtected && !hasSession) {
    return NextResponse.redirect(new URL("/login", request.url));
  }

  if (isAuthPage && hasSession) {
    return NextResponse.redirect(new URL("/dashboard", request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    "/dashboard/:path*",
    "/generate/:path*",
    "/history/:path*",
    "/project/:path*",
    "/settings/:path*",
    "/login",
    "/register",
  ],
};
