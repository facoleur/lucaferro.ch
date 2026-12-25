import { isLocale, LOCALE_COOKIE } from "@/i18n/config";
import { NextResponse, type NextRequest } from "next/server";

// Shareable language links: /blog/brain?lang=fr saves the language, then
// redirects to the clean URL so the language toggle keeps working.
export function middleware(request: NextRequest) {
  const lang = request.nextUrl.searchParams.get("lang");
  if (!isLocale(lang)) return NextResponse.next();

  const url = request.nextUrl.clone();
  url.searchParams.delete("lang");

  const response = NextResponse.redirect(url);
  response.cookies.set(LOCALE_COOKIE, lang);
  return response;
}

export const config = {
  matcher: ["/((?!_next|api|.*\\..*).*)"],
};
