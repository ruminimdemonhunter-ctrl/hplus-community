import { getToken } from "next-auth/jwt";
import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

function isProtectedPath(pathname: string) {
  return (
    pathname.startsWith("/dashboard") ||
    pathname.startsWith("/onboarding") ||
    pathname.startsWith("/profile") ||
    pathname.startsWith("/projects/new") ||
    pathname.startsWith("/explore/people") ||
    pathname.startsWith("/explore/projects")
  );
}

function isAuthPath(pathname: string) {
  return pathname.startsWith("/auth/signin") || pathname.startsWith("/auth/signup");
}

export async function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  if (
    pathname.startsWith("/_next") ||
    pathname.startsWith("/api") ||
    pathname === "/favicon.ico" ||
    pathname.includes(".")
  ) {
    return NextResponse.next();
  }

  const token = await getToken({
    req: request,
    secret: process.env.NEXTAUTH_SECRET ?? process.env.AUTH_SECRET,
  });

  const isAuthenticated = Boolean(token);

  console.info("[dashboard-debug] proxy: route check", {
    pathname,
    isAuthenticated,
  });

  if (isProtectedPath(pathname) && !isAuthenticated) {
    console.info("[dashboard-debug] proxy: unauthenticated protected route, redirect sign-in", {
      pathname,
    });
    const signInUrl = new URL("/auth/signin", request.url);
    signInUrl.searchParams.set("callbackUrl", pathname);
    return NextResponse.redirect(signInUrl);
  }

  if (isAuthPath(pathname) && isAuthenticated) {
    console.info(
      "[dashboard-debug] proxy: authenticated user on auth route, redirecting to auth-continue",
      {
        pathname,
      }
    );
    return NextResponse.redirect(new URL("/auth/continue", request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    "/dashboard/:path*",
    "/onboarding/:path*",
    "/profile/:path*",
    "/projects/new/:path*",
    "/explore/people/:path*",
    "/explore/projects/:path*",
    "/auth/signin",
    "/auth/signup",
  ],
};
