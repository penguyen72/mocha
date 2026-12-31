import { VENUE, type SiteCopy } from "@/content/site-content";
import type { Language } from "@/lib/language";

import {
  ArrowIcon,
  Blossom,
  BoxIcon,
  CalendarAddIcon,
  CalendarIcon,
  ChatIcon,
  EnvelopeIcon,
  GlobeIcon,
  PinIcon,
  Sprig,
} from "./art";
import { RsvpButton } from "./rsvp-button";

const eyebrow = "m-0 text-[11px] font-medium tracking-[0.24em] uppercase text-rose";
const sectionTitle = "mt-2.5 mb-0 font-display text-[26px] font-normal text-plum";
const primaryButton =
  "flex w-full items-center justify-center gap-2.5 rounded-full bg-plum font-medium text-white hover:bg-[#5c3340]";
const outlineLink =
  "inline-flex min-h-11 items-center gap-1.5 rounded-full border border-chip px-4 text-[13px] font-medium text-plum no-underline";

/** First screen: names, date, a way to switch language, and the RSVP card. */
export function RsvpHero({
  language,
  copy,
  daysLeftToReply,
}: {
  language: Language;
  copy: SiteCopy;
  daysLeftToReply: number;
}) {
  const other: Language = language === "vi" ? "en" : "vi";
  return (
    <section
      id="top"
      aria-labelledby="rsvp-title"
      className="relative overflow-hidden bg-blush px-5 pt-[104px] pb-12 text-center"
    >
      <Sprig className="absolute -top-0.5 -left-2" />
      <Sprig className="absolute -top-0.5 -right-2" flip />
      <p className="relative m-0 text-[11px] font-medium tracking-[0.3em] uppercase text-rose">{copy.eyebrow}</p>
      <h1 className="relative mt-3.5 mb-0 font-display text-4xl leading-[1.15] font-normal text-plum">
        Peyton <span className="font-amp text-amp italic">&amp;</span> Liane
      </h1>
      <p className="mt-2.5 mb-0 text-xs font-medium tracking-[0.2em] uppercase text-plum">{copy.dateCaps}</p>
      <a
        href={`/lang/${other}`}
        lang={other}
        hrefLang={other}
        className="mt-2.5 inline-flex min-h-11 items-center gap-1.5 px-3 text-sm font-medium text-plum underline underline-offset-[3px]"
      >
        <GlobeIcon className="text-rose" />
        {copy.switchTo}
      </a>
      <div className="mt-3.5 rounded-3xl border border-card-line bg-white px-[22px] pt-8 pb-[26px]">
        <h2 id="rsvp-title" className="m-0 font-display text-[30px] leading-tight font-normal text-plum">
          {copy.rsvpTitle}
        </h2>
        <p className="mx-auto mt-2.5 mb-0 max-w-[280px] text-[15px] leading-normal">{copy.rsvpText}</p>
        <p className="mx-auto mt-2 mb-0 max-w-[300px] text-[13px] leading-normal text-balance text-ink-soft">
          {copy.kidsNote}
        </p>
        <RsvpButton className={`${primaryButton} mt-[22px] min-h-[60px] text-[17px] tracking-[0.06em]`}>
          {copy.rsvpButton}
          <ArrowIcon />
        </RsvpButton>
        <p className="mt-3.5 mb-0 text-[13px] font-medium text-rose">{copy.daysLeftToReply(daysLeftToReply)}</p>
      </div>
    </section>
  );
}

export function Families({ copy }: { copy: SiteCopy }) {
  const sides = [
    { name: copy.groom, side: copy.groomSide, parents: copy.groomParents },
    { name: copy.bride, side: copy.brideSide, parents: copy.brideParents },
  ];
  return (
    <section aria-labelledby="families-title" className="bg-white px-6 py-12 text-center">
      <Blossom className="mx-auto" />
      <h2 id="families-title" className={sectionTitle}>
        {copy.familiesTitle}
      </h2>
      <p className="mx-auto mt-3.5 mb-0 max-w-[330px] font-display text-base leading-relaxed italic">
        {copy.familiesIntro}
      </p>
      <div className="mt-7 grid grid-cols-2 gap-3">
        {sides.map((s) => (
          <div key={s.name} className="rounded-2xl bg-tint px-2.5 py-5">
            <p className="m-0 text-[13px] font-medium tracking-[0.12em] uppercase text-plum">{s.name}</p>
            <p className="mt-2 mb-0 text-[11px] font-medium tracking-[0.22em] uppercase text-rose">{s.side}</p>
            <p className="mt-2.5 mb-0 font-display text-[15px] leading-relaxed italic">
              {s.parents[0]}
              <br />
              {s.parents[1]}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}

export function Reception({
  copy,
  daysToGo,
  calendarHref,
}: {
  copy: SiteCopy;
  daysToGo: number;
  calendarHref: string;
}) {
  return (
    <section id="details" aria-labelledby="reception-title" className="bg-tint px-6 py-12 text-center">
      <Blossom className="mx-auto" />
      <h2 id="reception-title" className={sectionTitle}>
        {copy.receptionTitle}
      </h2>
      <div className="mt-6 flex flex-col gap-3 text-left">
        <div className="flex gap-3.5 rounded-2xl bg-white p-5">
          <CalendarIcon className="mt-0.5 flex-none text-rose" />
          <div>
            <p className={eyebrow}>{copy.whenLabel}</p>
            <p className="mt-1.5 mb-0 text-base leading-snug font-medium text-plum">{copy.whenDate}</p>
            <p className="mt-0.5 mb-0 font-display text-[15px] italic">{copy.whenTime}</p>
            <div className="mt-3 flex flex-wrap items-center gap-2">
              <p className="m-0 rounded-full bg-petal px-3 py-1.5 text-xs text-rose">{copy.daysToGo(daysToGo)}</p>
              <a href={calendarHref} className={outlineLink}>
                <CalendarAddIcon className="text-rose" />
                {copy.addToCalendar}
              </a>
            </div>
          </div>
        </div>

        <div className="flex gap-3.5 rounded-2xl bg-white p-5">
          <PinIcon className="mt-0.5 flex-none text-rose" />
          <div className="min-w-0 flex-1">
            <p className={eyebrow}>{copy.whereLabel}</p>
            <p className="mt-1.5 mb-0 text-base font-medium text-plum">{copy.venueName}</p>
            <p className="mt-0.5 mb-0 text-sm leading-normal">
              {VENUE.street}
              <br />
              {VENUE.city}
            </p>
            <div className="mt-3.5 flex flex-wrap gap-2">
              <a href={VENUE.googleMapsUrl} className={outlineLink}>
                Google Maps
              </a>
              <a href={VENUE.appleMapsUrl} className={outlineLink}>
                Apple Maps
              </a>
            </div>
          </div>
        </div>

        <div className="rounded-2xl bg-white p-5">
          <p className={eyebrow}>{copy.scheduleLabel}</p>
          <ol className="mt-3 mb-0 flex list-none flex-col p-0">
            {copy.schedule.map((item, index) => (
              <li key={item.time} className={`flex gap-3.5 py-3 ${index ? "border-t border-line" : ""}`}>
                <p className="m-0 w-[88px] flex-none text-[15px] font-medium whitespace-nowrap text-plum">
                  {item.time}
                </p>
                <p className="m-0 min-w-0 flex-1 text-[15px] leading-normal">{item.what}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

export function Attire({ copy }: { copy: SiteCopy }) {
  const welcome = ["#E8B4BE", "#A9BFA0", "#3F4D6B", "#6F3F4C"];
  const avoid = ["#FFFFFF", "#F3EAD8"];
  return (
    <section id="attire" aria-labelledby="attire-title" className="bg-white px-7 py-12 text-center">
      <Blossom className="mx-auto" />
      <h2 id="attire-title" className={sectionTitle}>
        {copy.attireTitle}
      </h2>
      <p className="mt-4 mb-0 text-xs font-medium tracking-[0.24em] uppercase text-plum">{copy.attireKind}</p>
      <p className="mx-auto mt-2.5 mb-0 max-w-[320px] text-[15px] leading-relaxed">{copy.attireText}</p>
      <div className="mt-6 flex justify-center gap-7">
        <div className="flex flex-col items-center gap-2">
          <div className="flex gap-1.5" aria-hidden="true">
            {welcome.map((color) => (
              <span key={color} className="size-[22px] rounded-full" style={{ background: color }} />
            ))}
          </div>
          <p className="m-0 text-xs">{copy.attireYes}</p>
        </div>
        <div className="flex flex-col items-center gap-2">
          <div className="flex gap-1.5" aria-hidden="true">
            {avoid.map((color) => (
              <span
                key={color}
                className="size-[22px] rounded-full border border-[#D9C9CC]"
                style={{
                  background: `linear-gradient(135deg, ${color} 46%, #B9838E 46%, #B9838E 54%, ${color} 54%)`,
                }}
              />
            ))}
          </div>
          <p className="m-0 text-xs">{copy.attireNo}</p>
        </div>
      </div>
    </section>
  );
}

export function Gifts({ copy }: { copy: SiteCopy }) {
  return (
    <section id="gifts" aria-labelledby="gifts-title" className="bg-tint px-7 py-12 text-center">
      <EnvelopeIcon className="mx-auto text-rose" />
      <h2 id="gifts-title" className={sectionTitle}>
        {copy.giftsTitle}
      </h2>
      <p className="mx-auto mt-3.5 mb-0 max-w-[320px] font-display text-base leading-relaxed italic">
        {copy.giftsLead}
      </p>
      <p className="mx-auto mt-2.5 mb-0 max-w-[320px] text-[15px] leading-relaxed">{copy.giftsText}</p>
      <p className="mt-[18px] mb-0 inline-flex items-center gap-2 rounded-full border border-card-line bg-white px-4 py-2.5 text-sm font-medium text-plum">
        <BoxIcon className="flex-none text-rose" />
        {copy.cardBox}
      </p>
    </section>
  );
}

export function Reminder({ copy }: { copy: SiteCopy }) {
  return (
    <section aria-labelledby="reminder-title" className="bg-white px-5 py-10 text-center">
      <div className="rounded-3xl bg-blush px-[22px] py-8">
        <h2 id="reminder-title" className="m-0 font-display text-2xl font-normal text-plum">
          {copy.reminderTitle}
        </h2>
        <p className="mx-auto mt-2.5 mb-0 max-w-[290px] text-sm leading-relaxed">{copy.rsvpText}</p>
        <RsvpButton className={`${primaryButton} mx-auto mt-5 min-h-14 max-w-[320px] text-[15px] tracking-[0.06em]`}>
          {copy.rsvpButton}
        </RsvpButton>
      </div>
    </section>
  );
}

export function SiteFooter({ copy }: { copy: SiteCopy }) {
  return (
    <footer className="bg-tint px-7 pt-12 pb-12 text-center">
      <p className="mx-auto mt-0 mb-0 flex max-w-[300px] items-start justify-center gap-2 text-sm leading-normal">
        <ChatIcon className="mt-px flex-none text-rose" />
        <span>{copy.questions}</span>
      </p>
      <span aria-hidden="true" className="mx-auto mt-9 mb-8 block h-px w-10 bg-chip" />
      <svg width="120" height="80" viewBox="0 0 130 90" className="mx-auto block" aria-hidden="true">
        <use href="#art-sprig" transform="translate(8 6)" />
      </svg>
      <p className="mx-auto mt-[18px] mb-0 max-w-[300px] font-display text-[17px] leading-relaxed italic">
        {copy.closing}
      </p>
      <p className="mt-4 mb-0 font-display text-xl text-plum">
        Peyton <span className="font-amp text-amp italic">&amp;</span> Liane
      </p>
      <p className="mt-1.5 mb-0 text-[13px] tracking-[0.08em] text-ink-soft">{copy.footerDate}</p>
    </footer>
  );
}
