import createMiddleware from "next-intl/middleware";
import { NextResponse, NextRequest } from "next/server";
import { routing } from "./i18n/routing";

const intlMiddleware = createMiddleware(routing);

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Already has locale prefix, just continue with intlMiddleware
  const pathnameLocale = pathname.split("/")[1];
  const isLocalePrefixed = routing.locales.includes(
    pathnameLocale as "en" | "fr"
  );

  // Redirect from root `/` if there's a NEXT_LOCALE cookie
  if (!isLocalePrefixed && pathname === "/") {
    const cookieLocale = request.cookies.get("NEXT_LOCALE")?.value as
      | "en"
      | "fr"
      | undefined;
    const locale: "en" | "fr" = routing.locales.includes(
      cookieLocale as "en" | "fr"
    )
      ? (cookieLocale as "en" | "fr")
      : routing.defaultLocale;

    const url = request.nextUrl.clone();
    url.pathname = `/${locale}`;

    const response = NextResponse.redirect(url, 301);
    response.headers.set("x-redirect-type", "locale-redirect");
    return response;
  }

  // Always call intlMiddleware, then add custom headers
  const response = intlMiddleware(request);
  response.headers.set("x-current-path", pathname);

  return response;
}

export const config = {
  matcher: ["/((?!api|_next|_vercel|.*\\..*).*)"],
};
