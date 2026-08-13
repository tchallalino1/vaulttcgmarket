import { type NextRequest } from "next/server";
import { updateSession } from "@/lib/supabase/middleware";
import { NextResponse } from "next/server";

export async function middleware(request: NextRequest) {
  const response = await updateSession(request);

  // Protect admin routes
  if (request.nextUrl.pathname.startsWith("/admin")) {
    const supabaseResponse = await updateSession(request);

    // Check if user is authenticated by looking for auth cookies
    const cookies = request.cookies;
    const hasAuthCookie = cookies.getAll().some(
      (cookie) =>
        cookie.name.startsWith("sb-") ||
        cookie.name.includes("auth-token")
    );

    // For admin routes, we need to verify via server-side
    // Redirect to admin login if not authenticated
    if (!hasAuthCookie && request.nextUrl.pathname !== "/admin/login") {
      const loginUrl = new URL("/admin/login", request.url);
      loginUrl.searchParams.set("redirect", request.nextUrl.pathname);
      return NextResponse.redirect(loginUrl);
    }

    return supabaseResponse;
  }

  return response;
}

export const config = {
  matcher: [
    "/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)",
  ],
};
