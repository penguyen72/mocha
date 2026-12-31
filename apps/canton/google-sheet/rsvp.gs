/**
 * Peyton & Liane – Canton House reception RSVPs
 *
 * Saves each RSVP from the wedding website as a new row in this Google Sheet.
 * Paste this whole file into Extensions → Apps Script (replacing what's there),
 * set SECRET below, then Deploy → New deployment → Web app.
 *
 * To update it later, paste the new version here, save, then Deploy → Manage deployments →
 * edit (pencil) → Version: New version → Deploy. The web app URL stays the same.
 */

// Make up a long random password (30+ letters and numbers) and paste it here.
// The website sends the same password, so only your site can add rows.
const SECRET = 'PASTE-A-LONG-RANDOM-PASSWORD-HERE';

const SHEET_NAME = 'RSVPs';
const HEADERS = [
  'Submitted at',
  'Language',
  'First name',
  'Last name',
  'Attending',
  'Side',
  'Party size',
  'Other guests (first and last names)',
  'Phone or email',
  'Message',
];

function doPost(e) {
  let body;
  try {
    body = JSON.parse((e && e.postData && e.postData.contents) || '{}');
  } catch (err) {
    return reply_({ ok: false, error: 'bad_request' });
  }

  if (!SECRET || SECRET.indexOf('PASTE-') === 0 || body.secret !== SECRET) {
    return reply_({ ok: false, error: 'unauthorized' });
  }

  const attending = body.attending === 'yes' ? 'Yes' : body.attending === 'no' ? 'No' : '';
  const first = clean_(body.firstName, 80);
  const last = clean_(body.lastName, 80);
  if (!attending || (!first && !last)) {
    return reply_({ ok: false, error: 'missing_fields' });
  }

  const side = attending === 'Yes'
    ? (body.side === 'peyton' ? 'Peyton' : body.side === 'liane' ? 'Liane' : '')
    : '';
  if (attending === 'Yes' && !side) {
    return reply_({ ok: false, error: 'missing_fields' });
  }

  const guests = Array.isArray(body.guests) ? body.guests.slice(0, 9) : [];
  const guestNames = attending === 'Yes'
    ? guests
        .map(function (g) { return [clean_(g && g.firstName, 80), clean_(g && g.lastName, 80)].join(' ').trim(); })
        .filter(function (name) { return name; })
        .join('; ')
    : '';
  const partySize = attending === 'Yes' ? Math.min(10, Math.max(1, Number(body.partySize) || 1)) : 0;

  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    const sheet = getSheet_();
    sheet.appendRow([
      new Date(),
      body.language === 'vi' ? 'Tiếng Việt' : 'English',
      first,
      last,
      attending,
      side,
      partySize,
      guestNames,
      clean_(body.contact, 120),
      clean_(body.message, 1000),
    ]);
  } finally {
    lock.releaseLock();
  }

  return reply_({ ok: true });
}

function getSheet_() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sheet = ss.getSheetByName(SHEET_NAME);
  if (!sheet) {
    sheet = ss.insertSheet(SHEET_NAME);
  }
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(HEADERS);
  } else {
    // Keeps the header row up to date if columns were added since the sheet was made.
    const header = sheet.getRange(1, 1, 1, HEADERS.length);
    if (header.getValues()[0].join('|') !== HEADERS.join('|')) header.setValues([HEADERS]);
  }
  sheet.setFrozenRows(1);
  sheet.getRange(1, 1, 1, HEADERS.length).setFontWeight('bold');
  return sheet;
}

// Trims text, limits its length, and stops it from being read as a spreadsheet formula.
function clean_(value, maxLength) {
  let text = String(value == null ? '' : value).replace(/\s+/g, ' ').trim().slice(0, maxLength);
  if (/^[=+\-@]/.test(text)) {
    text = "'" + text;
  }
  return text;
}

function reply_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}
