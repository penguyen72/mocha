# Canton Reception Site Design

**Date:** 2026-12-30
**Status:** Approved by Peyton in conversation (design reviewed screen by screen)
**Design source:** Claude Design canvas "Peyton & Liane – Reception Website"
(see `docs/superpowers/reference/canton-reception-dc-source.md`)

## Purpose

Replace the Canton placeholder with the family website that the printed reception invitation's QR
code opens. It must work well on phones, read naturally in English and Vietnamese, and make RSVPing
the first and most obvious thing to do.

## Event facts

- Wedding reception only (no ceremony on the page), Canton House, 2255 Pleasant Hill Road,
  Duluth, Georgia.
- Saturday, November 6, 2027. 6:00 PM arrival, cocktail hour and photos with the couple;
  7:00 PM reception begins; 7:30 PM dinner. The invitation says "six o'clock".
- RSVP by September 1, 2027. Each invitation goes to a family: one reply covers everyone in the
  party who is coming, kids included, with every person's first and last name.
- Formal attire, any color except white or cream. Monetary gifts; a card box at the reception.
- Questions go to Peyton, Liane, or their parents (no phone numbers on the site).
- Not included by decision: lodging, parking, visa-letter note, wedding party, FAQ.

## Page

One long page, no tabs or hidden sections, max width 520 px, centered on larger screens:

1. Sticky header: P & L monogram, outlined RSVP button, English | Tiếng Việt switch.
2. RSVP hero (blush): names, date, link to the other language, white RSVP card with the deadline,
   "one person can RSVP for the whole family", the main RSVP button and days left to reply.
3. Families (white): both names with "Son of / Daughter of" (Nhà Trai / Nhà Gái with Ông / Bà in
   Vietnamese) and parents.
4. The reception (tint): date and time with a countdown and Add to calendar, venue with Google and
   Apple Maps links, the evening schedule.
5. What to wear (white), 6. Gifts (tint), 7. "Haven't replied yet?" reminder card (white),
   8. Footer (tint) with the questions note.

Look matches the invitation: white and blush from the wedding palette, plum text, cherry-blossom
line art, Playfair Display, Be Vietnam Pro, and Bodoni Moda for the "&". Every text color keeps
4.5:1 contrast on its background.

## Language

No language gate or popup. The server picks the language per request: saved cookie
(`canton-lang`) → first English or Vietnamese entry in `Accept-Language` (by q-value) →
Vietnamese. Switching uses plain links to `/lang/en` and `/lang/vi`, a route handler that sets
the cookie for a year and redirects to `/`, so it works without JavaScript and the page renders in
the right language on the first paint.

## RSVP

- All RSVP buttons open one native `<dialog>` form (client component; the rest of the page stays
  server-rendered).
- Order: attending yes/no first; if yes, "Whose guest are you?" (Peyton's or Liane's family and
  friends, required, no "both", since the side they choose is the side of the room they sit on),
  then "How many people in your family are coming?" (1–10), then one name row
  per person (first row "Your name", then Guest 2, 3…; family name first in Vietnamese); if no, only
  the replier's name. Then optional phone or email, optional message, and a hidden honeypot field.
- `/api/rsvp` validates and caps everything (`src/lib/rsvp.ts`), silently accepts honeypot
  submissions without saving them, and forwards clean replies with a shared secret to an Apps
  Script web app that appends a row to the couple's Google Sheet. The script rejects requests
  without the secret and neutralises text that would be read as a spreadsheet formula.
- **Decision:** this is an approved exception to the repository rule against posting to hosted
  form services; Peyton chose the private Google Sheet over a database or a third-party form.
  Configuration: `RSVP_SHEET_URL` and `RSVP_SHEET_SECRET` environment variables in Vercel. Without
  them the endpoint returns 503 and the form shows its error message.

## Link preview and icons

`opengraph-image.jpg` / `twitter-image.jpg` (1200×630, rendered from the design's link preview
artboard) with alt text; title "Peyton & Liane · Wedding Reception" and a bilingual description;
`metadataBase` is `https://mocha-canton.vercel.app`. The default favicon is replaced by a blossom
`icon.svg`.

## Testing

Vitest covers language resolution, RSVP validation, forwarding to the sheet (success, refusal,
unreachable, not configured, honeypot), calendar output, the sections' key content in both
languages, and the form flow (validation, guest rows, declining, send failure, Vietnamese name
order).
