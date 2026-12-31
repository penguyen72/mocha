/**
 * Peyton & Liane – Canton House reception RSVPs
 *
 * Saves each RSVP from the wedding website to this Google Sheet, one row per guest, so the
 * rows add up to the head count. Everyone in the same reply shares a Party # and the name of
 * the person who replied, so families can be seated together. A Summary tab adds up totals.
 *
 * Paste this whole file into Extensions → Apps Script (replacing what's there), save, then
 * Deploy → New deployment → Web app (Execute as: Me, Who has access: Anyone).
 *
 * To update it later, paste the new version here, save, then Deploy → Manage deployments →
 * edit (pencil) → Version: New version → Deploy. The web app URL stays the same.
 */

// Make up a long random password (30+ letters and numbers) and paste it here. Put the same
// password in Vercel as RSVP_SHEET_SECRET, so only your site can add rows.
const SECRET = 'PASTE-A-LONG-RANDOM-PASSWORD-HERE';

const SHEET_NAME = 'RSVPs';
const SUMMARY_NAME = 'Summary';
const HEADERS = [
  'Submitted at',
  'Party #',
  'Party (who replied)',
  'Side',
  'First name',
  'Last name',
  'Attending',
  'Party size',
  'Phone or email',
  'Message',
  'Language',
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

  // Everyone in this reply: the person who replied first, then the other guests.
  const people = [{ first: first, last: last }];
  if (attending === 'Yes' && Array.isArray(body.guests)) {
    body.guests.slice(0, 9).forEach(function (g) {
      const person = { first: clean_(g && g.firstName, 80), last: clean_(g && g.lastName, 80) };
      if (person.first || person.last) people.push(person);
    });
  }

  const now = new Date();
  const partyName = [first, last].join(' ').trim();
  const contact = clean_(body.contact, 120);
  const message = clean_(body.message, 1000);
  const language = body.language === 'vi' ? 'Tiếng Việt' : 'English';

  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    const sheet = getSheet_();
    const partyNumber = nextPartyNumber_(sheet);
    const rows = people.map(function (person, i) {
      return [
        now,
        partyNumber,
        partyName,
        side,
        person.first,
        person.last,
        attending,
        i === 0 ? (attending === 'Yes' ? people.length : 0) : '',
        i === 0 ? contact : '',
        i === 0 ? message : '',
        language,
      ];
    });
    sheet.getRange(sheet.getLastRow() + 1, 1, rows.length, HEADERS.length).setValues(rows);
    ensureSummary_();
  } finally {
    lock.releaseLock();
  }

  return reply_({ ok: true });
}

function getSheet_() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sheet = ss.getSheetByName(SHEET_NAME);
  if (!sheet) {
    sheet = ss.insertSheet(SHEET_NAME, 0);
  }
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(HEADERS);
  } else {
    // Keeps the header row up to date if the columns changed since the sheet was made.
    const header = sheet.getRange(1, 1, 1, HEADERS.length);
    if (header.getValues()[0].join('|') !== HEADERS.join('|')) header.setValues([HEADERS]);
  }
  sheet.setFrozenRows(1);
  sheet.getRange(1, 1, 1, HEADERS.length).setFontWeight('bold');
  return sheet;
}

// One more than the highest Party # so far, so deleting test rows never repeats a number.
function nextPartyNumber_(sheet) {
  const lastRow = sheet.getLastRow();
  if (lastRow < 2) return 1;
  const numbers = sheet.getRange(2, 2, lastRow - 1, 1).getValues();
  let max = 0;
  numbers.forEach(function (row) {
    const n = Number(row[0]);
    if (n > max) max = n;
  });
  return max + 1;
}

// A small Summary tab with live totals. It is only created once, so you can restyle it freely.
function ensureSummary_() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  if (ss.getSheetByName(SUMMARY_NAME)) return;
  const summary = ss.insertSheet(SUMMARY_NAME);
  const r = "'" + SHEET_NAME + "'!";
  summary.getRange(1, 1, 6, 2).setValues([
    ['Guests coming', '=COUNTIF(' + r + 'G2:G,"Yes")'],
    ["Peyton's side", '=COUNTIFS(' + r + 'G2:G,"Yes",' + r + 'D2:D,"Peyton")'],
    ["Liane's side", '=COUNTIFS(' + r + 'G2:G,"Yes",' + r + 'D2:D,"Liane")'],
    ['Families coming', '=IFERROR(COUNTUNIQUE(FILTER(' + r + 'B2:B,' + r + 'G2:G="Yes")),0)'],
    ["Families who can't come", '=COUNTIF(' + r + 'G2:G,"No")'],
    ['Replies in total', '=COUNTUNIQUE(' + r + 'B2:B)'],
  ]);
  summary.getRange(1, 1, 6, 1).setFontWeight('bold');
  summary.autoResizeColumn(1);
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
