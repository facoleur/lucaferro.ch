import { isLocale, LOCALE_COOKIE } from "@/i18n/config";
import { NextResponse, userAgent, type NextRequest } from "next/server";

// Shareable language links: /blog/brain?lang=fr saves the language, then
// redirects to the clean URL so the language toggle keeps working.
export function middleware(request: NextRequest) {
  const lang = request.nextUrl.searchParams.get("lang");
  if (!isLocale(lang)) return NextResponse.next();

  // Link-preview crawlers (LinkedIn, Slack...) drop cookies on redirect, so
  // serve them the requested language directly.
  if (userAgent(request).isBot) {
    request.cookies.set(LOCALE_COOKIE, lang);
    return NextResponse.next({ request: { headers: request.headers } });
  }

  const url = request.nextUrl.clone();
  url.searchParams.delete("lang");

  const response = NextResponse.redirect(url);
  response.cookies.set(LOCALE_COOKIE, lang);
  return response;
}

export const config = {
  matcher: ["/((?!_next|api|.*\\..*).*)"],
};
