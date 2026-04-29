import { NextResponse } from "next/server";

export function proxy(req) {
  const isAdminRoute = req.nextUrl.pathname.startsWith("/admin");
  const isLoginPage = req.nextUrl.pathname === "/admin/login";
  const adminCookie = req.cookies.get("admin-auth")?.value;

  if (isAdminRoute && !isLoginPage && adminCookie !== "authenticated") {
    return NextResponse.redirect(new URL("/admin/login", req.url));
  }

  if (isLoginPage && adminCookie === "authenticated") {
    return NextResponse.redirect(new URL("/admin/dashboard", req.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/admin/:path*"],
};
