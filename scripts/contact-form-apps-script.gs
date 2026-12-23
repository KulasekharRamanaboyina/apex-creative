/**
 * APEX Creative contact form → Google Sheet.
 *
 * Setup (once):
 * 1. Create a Google Sheet, e.g. "APEX contact enquiries".
 * 2. In the sheet: Extensions → Apps Script. Replace the editor's contents
 *    with this file and click Save.
 * 3. Deploy → New deployment → type "Web app".
 *      Execute as: Me
 *      Who has access: Anyone
 *    Click Deploy, allow the permissions, and copy the Web app URL
 *    (it ends in /exec).
 * 4. Put that URL in the site's .env.local (and in the hosting provider's
 *    environment variables for production builds):
 *      NEXT_PUBLIC_CONTACT_ENDPOINT=https://script.google.com/macros/s/…/exec
 *    then rebuild the site.
 *
 * After editing this script later, use Deploy → Manage deployments → Edit →
 * Version: New version, so the same URL serves the new code.
 */

const SHEET_NAME = 'Enquiries';
const HEADERS = ['Received', 'Name', 'Company', 'Email', 'Interested in', 'Message', 'Page'];
const LIMITS = { name: 120, company: 160, email: 200, interests: 300, message: 1500, page: 300 };

function doPost(e) {
  const p = (e && e.parameter) || {};

  // Hidden honeypot field: real visitors never fill it in, bots usually do.
  if (p.website) return json({ ok: true });

  const name = clean(p.name, LIMITS.name);
  const email = clean(p.email, LIMITS.email);
  if (!name || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return json({ ok: false, error: 'Name and a valid email are required.' });
  }

  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    const sheet = getSheet();
    sheet.appendRow([
      new Date(),
      name,
      clean(p.company, LIMITS.company),
      email,
      clean(p.interests, LIMITS.interests),
      clean(p.message, LIMITS.message),
      clean(p.page, LIMITS.page),
    ]);
  } finally {
    lock.releaseLock();
  }
  return json({ ok: true });
}

function getSheet() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sheet = ss.getSheetByName(SHEET_NAME);
  if (!sheet) sheet = ss.insertSheet(SHEET_NAME);
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(HEADERS);
    sheet.getRange(1, 1, 1, HEADERS.length).setFontWeight('bold');
    sheet.setFrozenRows(1);
  }
  return sheet;
}

/** Trim, cap the length and stop values being read as spreadsheet formulas. */
function clean(value, max) {
  const text = String(value || '').trim().slice(0, max);
  return /^[=+\-@]/.test(text) ? "'" + text : text;
}

function json(body) {
  return ContentService.createTextOutput(JSON.stringify(body)).setMimeType(ContentService.MimeType.JSON);
}
