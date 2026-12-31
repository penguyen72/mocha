export type Language = "en" | "vi";

export const LANGUAGES: readonly Language[] = ["en", "vi"];

/** Remembers a guest's chosen language for a year. */
export const LANGUAGE_COOKIE = "canton-lang";
export const LANGUAGE_COOKIE_MAX_AGE = 60 * 60 * 24 * 365;

/** Used when neither a saved choice nor the phone's languages say English or Vietnamese. */
export const DEFAULT_LANGUAGE: Language = "vi";

export function isLanguage(value: unknown): value is Language {
  return value === "en" || value === "vi";
}

/**
 * Picks the page language: a saved choice wins; otherwise the first of the browser's preferred
 * languages that is English or Vietnamese (by Accept-Language order and q-values); otherwise
 * Vietnamese.
 */
export function resolveLanguage(
  savedChoice: string | undefined | null,
  acceptLanguage: string | undefined | null,
): Language {
  if (isLanguage(savedChoice)) return savedChoice;

  const preferences = (acceptLanguage ?? "")
    .split(",")
    .map((part, index) => {
      const [tag = "", ...params] = part.trim().split(";");
      const qParam = params.map((p) => p.trim()).find((p) => p.startsWith("q="));
      const q = qParam ? Number.parseFloat(qParam.slice(2)) : 1;
      return { tag: tag.trim().toLowerCase(), q: Number.isFinite(q) ? q : 0, index };
    })
    .filter((p) => p.tag && p.q > 0)
    .sort((a, b) => b.q - a.q || a.index - b.index);

  for (const { tag } of preferences) {
    const base = tag.split("-")[0];
    if (isLanguage(base)) return base;
  }
  return DEFAULT_LANGUAGE;
}
