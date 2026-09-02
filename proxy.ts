import { auth } from "@/lib/auth";
import { NextResponse } from "next/server";

// All routes that require authentication
const PROTECTED_PATHS = [
  "/dashboard",
  "/events",
  "/meetings",
  "/availability",
  "/settings",
];

function isProtected(pathname: string): boolean {
  return PROTECTED_PATHS.some(
    (p) => pathname === p || pathname.startsWith(p + "/"),
  );
}

export default auth(function proxy(req) {
  const { pathname } = req.nextUrl;
  const isLoggedIn = !!req.auth;
  const username =
    (req.auth?.user as { username?: string | null } | undefined)?.username ??
    null;

  // Protect dashboard routes — must be logged in
  if (isProtected(pathname) && !isLoggedIn) {
    const loginUrl = new URL("/login", req.url);
    loginUrl.searchParams.set("callbackUrl", req.nextUrl.href);
    return NextResponse.redirect(loginUrl);
  }

  // Protect onboarding — must be logged in
  if (pathname === "/onboarding" && !isLoggedIn) {
    return NextResponse.redirect(new URL("/login", req.url));
  }

  // Skip onboarding if user already has a username
  if (pathname === "/onboarding" && isLoggedIn && username) {
    return NextResponse.redirect(new URL("/dashboard", req.url));
  }

  // Redirect logged-in users away from /login and /register
  if ((pathname === "/login" || pathname === "/register") && isLoggedIn) {
    return NextResponse.redirect(
      new URL(username ? "/dashboard" : "/onboarding", req.url),
    );
  }
});

export const config = {
  matcher: ["/((?!api|_next/static|_next/image|favicon.ico).*)"],
};
