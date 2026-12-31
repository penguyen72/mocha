import { NextResponse, type NextRequest } from "next/server";

import { isLanguage, LANGUAGE_COOKIE, LANGUAGE_COOKIE_MAX_AGE } from "@/lib/language";

/** Saves the guest's language choice and sends them back to the page. Works without JavaScript. */
export async function GET(request: NextRequest, ctx: RouteContext<"/lang/[lang]">) {
  const { lang } = await ctx.params;
  const response = NextResponse.redirect(new URL("/", request.url), 303);
  if (isLanguage(lang)) {
    response.cookies.set(LANGUAGE_COOKIE, lang, {
      path: "/",
      maxAge: LANGUAGE_COOKIE_MAX_AGE,
      sameSite: "lax",
      secure: request.nextUrl.protocol === "https:",
    });
  }
  return response;
}
