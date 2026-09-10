/**
 * Google Apps Script backend for the RSVP form on the wedding website.
 *
 * Setup:
 * 1. Go to https://sheets.google.com and create a new spreadsheet
 *    (e.g. "Wazeefa & Damiru RSVPs"). Add a header row to the first sheet:
 *      Timestamp | First Name | Last Name | Attending
 * 2. In the spreadsheet, open Extensions > Apps Script.
 * 3. Delete any starter code and paste in the contents of this file.
 * 4. Click Deploy > New deployment.
 *      - Click the gear icon next to "Select type" and choose "Web app".
 *      - Description: RSVP handler
 *      - Execute as: Me
 *      - Who has access: Anyone
 * 5. Click Deploy and authorize the permissions it asks for (it's your own
 *    script acting on your own sheet, so this is safe).
 * 6. Copy the "Web app" URL it gives you (it ends in /exec).
 * 7. Paste that URL into RSVP_ENDPOINT near the top of index.html's RSVP
 *    script, replacing the placeholder.
 *
 * Every RSVP submitted on the site will then appear as a new row here,
 * with the whole guest list visible together in one sheet.
 */

function doPost(e) {
  var sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
  var params = e.parameter || {};

  sheet.appendRow([
    new Date(),
    params.firstName || "",
    params.lastName || "",
    params.attending || "",
  ]);

  return ContentService
    .createTextOutput(JSON.stringify({ result: "success" }))
    .setMimeType(ContentService.MimeType.JSON);
}
