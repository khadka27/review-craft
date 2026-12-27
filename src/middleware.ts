import { NextResponse, type NextRequest } from "next/server";
import { detectLocaleFromPathname } from "@/lib/seo/i18n-routes";

export function middleware(req: NextRequest) {
  const locale = detectLocaleFromPathname(req.nextUrl.pathname);
  const requestHeaders = new Headers(req.headers);
  requestHeaders.set("x-rc-locale", locale);

  return NextResponse.next({
    request: {
      headers: requestHeaders,
    },
  });
}

export const config = {
  // Never run locale middleware on APIs, Next assets, robots, sitemaps, or verification files.
  matcher: [
    "/((?!api|_next|brands|images|logo|icons|robots\\.txt|sitemap\\.xml|site\\.webmanifest|favicon\\.ico|.*\\.txt$|.*\\.json$|.*\\.(?:png|jpg|jpeg|webp|svg|css|js|map)$).*)",
  ],
};
