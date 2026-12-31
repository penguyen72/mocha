# Canton Reception Site — Source Design Reference

**Extracted:** 2026-12-30
**Source:** Claude Design canvas "Peyton & Liane – Reception Website"
**URL:** `https://claude.ai/artifact/DaKYXVAM64q9gB2fDxx2iQ`

This is source material, not a spec; the approved behaviour is in
`docs/superpowers/specs/2026-12-30-canton-reception-site-design.md`.

## Artboards

- `Main.dc.html`: the interactive page at phone width (390 px). Opens in the phone's language,
  holds all copy for both languages in its `renderVals()` dictionary, and opens the RSVP form.
- `English.dc.html` / `Vietnamese.dc.html`: the full page in each language (they import `Main`).
- `RsvpForm.dc.html` / `RsvpFormVietnamese.dc.html`: the RSVP form, including the per-guest name
  rows and both thank-you states.
- `LinkPreview.dc.html`: the 1200×630 link preview image, rendered to
  `apps/canton/src/app/opengraph-image.jpg` and `twitter-image.jpg`.

The printed invitation (front English, back Vietnamese) is a separate canvas,
"Peyton & Liane – Reception Invitation" (`https://claude.ai/artifact/PoniKusJEhky5CnDwaTthS`).
Its fonts, colors and cherry-blossom art are the source for this site's look.
