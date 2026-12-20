import { NextRequest, NextResponse } from "next/server";
import { SESSION_COOKIE, verifySession } from "@/src/lib/auth";

const canonicalHost = "skillduckcourses.site";

export async function proxy(request: NextRequest) {
  const requestHost = (
    request.headers.get("x-forwarded-host") ??
    request.headers.get("host") ??
    request.nextUrl.hostname
  )
    .split(",")[0]
    .trim()
    .toLowerCase()
    .replace(/:\d+$/, "");
  if (requestHost === `www.${canonicalHost}`) {
    const canonicalUrl = request.nextUrl.clone();
    canonicalUrl.hostname = canonicalHost;
    canonicalUrl.port = "";
    canonicalUrl.protocol = "https:";
    return NextResponse.redirect(canonicalUrl, 308);
  }

  const pathname = request.nextUrl.pathname;
  if (pathname === "/checkout") {
    const response = NextResponse.next();
    response.headers.set("X-Robots-Tag", "noindex, nofollow");
    return response;
  }

  const protectedPath =
    pathname === "/admin" ||
    pathname.startsWith("/admin/") ||
    pathname === "/api/admin" ||
    pathname.startsWith("/api/admin/") ||
    pathname === "/dashboard" ||
    pathname.startsWith("/dashboard/") ||
    pathname === "/profile" ||
    pathname.startsWith("/profile/") ||
    pathname === "/api/profile" ||
    pathname.startsWith("/api/profile/") ||
    pathname === "/api/dashboard" ||
    pathname.startsWith("/api/dashboard/") ||
    pathname === "/exam" ||
    pathname.startsWith("/exam/") ||
    pathname === "/api/exams" ||
    pathname.startsWith("/api/exams/");
  if (!protectedPath) return NextResponse.next();

  if (pathname.startsWith("/verify/") || pathname.startsWith("/certificates/") || pathname.startsWith("/api/certificates/verify/")) {
    return NextResponse.next();
  }
  const session = await verifySession(request.cookies.get(SESSION_COOKIE)?.value);
  const adminPage = pathname === "/admin" || pathname.startsWith("/admin/");
  const adminApi = pathname.startsWith("/api/admin/");
  if (adminApi) {
    if (!session) {
      return NextResponse.json({ error: "Authentication required.", code: "UNAUTHENTICATED" }, { status: 401, headers: { "Cache-Control": "no-store", "X-Robots-Tag": "noindex, nofollow" } });
    }
    if (!session.isAdmin) {
      return NextResponse.json({ error: "Admin access required.", code: "ADMIN_REQUIRED" }, { status: 403, headers: { "Cache-Control": "no-store", "X-Robots-Tag": "noindex, nofollow" } });
    }
  }
  if (adminPage && !session?.isAdmin) {
    const loginUrl = request.nextUrl.clone();
    loginUrl.pathname = "/";
    loginUrl.search = "";
    loginUrl.searchParams.set("next", `${pathname}${request.nextUrl.search}`);
    const response = NextResponse.redirect(loginUrl);
    response.headers.set("X-Robots-Tag", "noindex, nofollow");
    return response;
  }
  if (!session) {
    if (pathname.startsWith("/api/")) {
      return NextResponse.json({ error: "Authentication required.", code: "UNAUTHENTICATED" }, { status: 401, headers: { "Cache-Control": "no-store", "X-Robots-Tag": "noindex, nofollow" } });
    }
    const loginUrl = request.nextUrl.clone();
    loginUrl.pathname = "/";
    loginUrl.search = "";
    loginUrl.searchParams.set("next", `${pathname}${request.nextUrl.search}`);
    const response = NextResponse.redirect(loginUrl);
    response.headers.set("X-Robots-Tag", "noindex, nofollow");
    return response;
  }
  if (request.nextUrl.pathname.startsWith("/exam") && !request.cookies.get("skillduck_exam_access")) {
    return NextResponse.redirect(new URL("/dashboard?error=watch_required", request.url));
  }

  const response = NextResponse.next();
  response.headers.set("X-Robots-Tag", "noindex, nofollow");
  response.headers.set("x-skillduck-admin", String(session.isAdmin));
  response.headers.set("x-skillduck-payment-bypass", String(session.canBypassPayment));
  return response;
}


export const config = {
  matcher: [
    "/",
    "/about",
    "/contact",
    "/privacy-policy",
    "/terms",
    "/checkout",
    "/course/:path*",
    "/verify/:path*",
    "/certificate/:path*",
    "/certificates/:path*",
    "/admin/:path*",
    "/api/admin/:path*",
    "/dashboard/:path*",
    "/profile/:path*",
    "/api/profile/:path*",
    "/api/dashboard/:path*",
    "/exam/:path*",
    "/api/exams/:path*",
  ],
};