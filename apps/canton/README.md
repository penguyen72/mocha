# Canton

Canton is the family wedding website for Peyton and Liane's reception at Canton House (Duluth,
Georgia) on Saturday, November 6, 2027. The printed invitation's QR code points here
(`https://mocha-canton.vercel.app`). See the [repository guide](../../README.md) for workspace
commands, verification, and deployment.

## What the site does

- **One long, mobile-first page in English and Vietnamese.** The language comes from the guest's
  saved choice, otherwise their phone's language, otherwise Vietnamese. The top bar's
  English / Tiếng Việt switch and the "Read in English / Xem bằng tiếng Việt" link go to
  `/lang/en` or `/lang/vi`, which save the choice in a cookie for a year and reload the page.
- **RSVP first.** Every RSVP button opens a full-screen form (`src/components/rsvp-dialog.tsx`)
  that collects each guest's first and last name. Replies go to `/api/rsvp`, which validates them
  (`src/lib/rsvp.ts`) and saves them to a Google Sheet (see below).
- **Add to calendar.** iPhone, iPad and Mac visitors get `/calendar.ics`; everyone else gets a
  Google Calendar link.
- **Link preview.** `src/app/opengraph-image.jpg` and `twitter-image.jpg` (with `.alt.txt`), plus
  the title and description in `src/content/site-content.ts`.

All wording, times and addresses live in `src/content/site-content.ts`.

## RSVP Google Sheet setup

RSVPs are saved by a small Apps Script attached to a Google Sheet the couple owns.

1. Create a Google Sheet (for example "Wedding RSVPs").
2. Open **Extensions → Apps Script**, replace everything with
   [`google-sheet/rsvp.gs`](google-sheet/rsvp.gs), and replace
   `PASTE-A-LONG-RANDOM-PASSWORD-HERE` with a long random password.
3. **Deploy → New deployment → Web app**, with *Execute as* **Me** and *Who has access*
   **Anyone**. Authorize it and copy the web app URL.
4. In the Vercel project for this app, add two environment variables (Production, and Preview if
   you want to test there), then redeploy:
   - `RSVP_SHEET_URL`: the web app URL from step 3
   - `RSVP_SHEET_SECRET`: the same password as in the script

Each guest becomes one row, so the rows add up to the head count. Everyone in the same reply
shares a Party # and the name of the person who replied (for seating families together), plus
the side (Peyton or Liane). Phone, message and party size go on the first row of each party. A
Summary tab totals guests coming, each side, and families who replied. Until both variables are set, the form shows
a "didn't go through" message and nothing is saved.

If you change the script later, use **Deploy → Manage deployments → Edit → New version** so the
URL stays the same.

## Development

```bash
pnpm dev     # http://localhost:3000
pnpm test    # vitest
```

To try RSVPs locally, put `RSVP_SHEET_URL` and `RSVP_SHEET_SECRET` in `apps/canton/.env.local`.

Fonts are bundled in `src/app/fonts` (subset to Latin and Vietnamese, SIL Open Font License; see
the `OFL-*.txt` files) so builds don't need network access.
