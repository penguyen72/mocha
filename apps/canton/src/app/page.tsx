import { headers } from "next/headers";

import { ArtDefs } from "@/components/art";
import { RsvpDialog } from "@/components/rsvp-dialog";
import {
  Attire,
  Families,
  Gifts,
  Reception,
  Reminder,
  RsvpHero,
  SiteFooter,
} from "@/components/sections";
import { SiteHeader } from "@/components/site-header";
import { EVENT_START, RSVP_DEADLINE, SITE_COPY } from "@/content/site-content";
import { calendarHref, daysUntil } from "@/lib/calendar";
import { getRequestLanguage } from "@/lib/request-language";

export default async function Home() {
  const [language, headerList] = await Promise.all([getRequestLanguage(), headers()]);
  const copy = SITE_COPY[language];
  const now = new Date();

  return (
    <div className="mx-auto max-w-[520px] bg-white shadow-[0_0_0_1px_var(--color-line)]">
      <ArtDefs />
      <SiteHeader language={language} copy={copy} />
      <main>
        <RsvpHero language={language} copy={copy} daysLeftToReply={daysUntil(RSVP_DEADLINE, now)} />
        <Families copy={copy} />
        <Reception
          copy={copy}
          daysToGo={daysUntil(EVENT_START, now)}
          calendarHref={calendarHref(headerList.get("user-agent"))}
        />
        <Attire copy={copy} />
        <Gifts copy={copy} />
        <Reminder copy={copy} />
      </main>
      <SiteFooter copy={copy} />
      <RsvpDialog language={language} copy={copy.form} />
    </div>
  );
}
