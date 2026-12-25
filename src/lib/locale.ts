"use server";

import { isLocale, Locale, LOCALE_COOKIE, matchLocale } from "@/i18n/config";
import { cookies, headers } from "next/headers";

export async function getUserLocale(): Promise<Locale> {
  const saved = (await cookies()).get(LOCALE_COOKIE)?.value;
  if (isLocale(saved)) return saved;

  return matchLocale((await headers()).get("accept-language"));
}

export async function setUserLocale(locale: Locale) {
  (await cookies()).set(LOCALE_COOKIE, locale);
}
