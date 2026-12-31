import type { SiteCopy } from "@/content/site-content";
import type { Language } from "@/lib/language";

import { RsvpButton } from "./rsvp-button";

const LANGUAGE_LABELS: Record<Language, string> = { en: "English", vi: "Tiếng Việt" };

/**
 * Sticky top bar: monogram, a quiet RSVP button, and an always-visible language switch. The
 * switch is plain links to /lang/en and /lang/vi, which save the choice and reload the page.
 */
export function SiteHeader({ language, copy }: { language: Language; copy: SiteCopy }) {
  return (
    <header className="sticky top-0 z-20 flex items-center gap-2 border-b border-line bg-white py-2 pr-3 pl-4">
      <a
        href="#top"
        aria-label={copy.monogramLabel}
        className="font-display text-lg text-plum italic no-underline"
      >
        P <span className="font-amp text-amp">&amp;</span> L
      </a>
      <RsvpButton className="ml-auto inline-flex min-h-9 items-center rounded-full border border-outline bg-white px-3.5 text-[13px] font-medium tracking-[0.04em] whitespace-nowrap text-plum">
        {copy.rsvpShort}
      </RsvpButton>
      <nav aria-label={copy.languageGroup} className="flex rounded-full bg-pill p-[3px]">
        {(["en", "vi"] as const).map((code) => {
          const current = code === language;
          return (
            <a
              key={code}
              href={`/lang/${code}`}
              lang={code}
              hrefLang={code}
              aria-current={current ? "true" : undefined}
              className={`inline-flex min-h-9 items-center rounded-full px-2.5 text-xs font-medium whitespace-nowrap no-underline ${
                current ? "bg-white text-plum shadow-[0_1px_3px_rgb(111_63_76_/_0.18)]" : "text-ink-soft"
              }`}
            >
              {LANGUAGE_LABELS[code]}
            </a>
          );
        })}
      </nav>
    </header>
  );
}
