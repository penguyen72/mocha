import { cookies, headers } from "next/headers";

import { LANGUAGE_COOKIE, resolveLanguage, type Language } from "./language";

/** The language for this request: the guest's saved choice, else their phone's, else Vietnamese. */
export async function getRequestLanguage(): Promise<Language> {
  const [cookieStore, headerList] = await Promise.all([cookies(), headers()]);
  return resolveLanguage(cookieStore.get(LANGUAGE_COOKIE)?.value, headerList.get("accept-language"));
}
