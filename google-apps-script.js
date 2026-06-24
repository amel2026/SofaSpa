/**
 * SofaSpa – Google Apps Script
 * Deploy sebagai Web App untuk menerima data form ke Google Sheets
 *
 * CARA DEPLOY:
 * 1. Buka script.google.com
 * 2. Buat project baru, paste kode ini
 * 3. Deploy > New Deployment > Web App
 * 4. Execute as: Me | Who has access: Anyone
 * 5. Copy Deployment URL, paste ke GOOGLE_SHEET_URL di script.js
 */

const SPREADSHEET_ID = '145vwXI7UlxK0tDd2c0mc9hLS7zSE_RJB4G2Aaul1r_w';
const SHEET_NAME = 'Waiting List';

function doPost(e) {
  try {
    const data = JSON.parse(e.postData.contents);
    const sheet = getOrCreateSheet();

    // Add header if empty
    if (sheet.getLastRow() === 0) {
      sheet.appendRow(['No', 'Nama Lengkap', 'Instagram', 'Waktu Daftar', 'Source URL']);
      sheet.getRange(1, 1, 1, 5).setFontWeight('bold').setBackground('#3BA8E0').setFontColor('#ffffff');
    }

    const rowNum = sheet.getLastRow() + 1;
    sheet.appendRow([
      rowNum - 1,
      data.name || '',
      data.instagram || '',
      data.timestamp || new Date().toLocaleString('id-ID'),
      data.source || ''
    ]);

    // Auto-resize columns
    sheet.autoResizeColumns(1, 5);

    return ContentService
      .createTextOutput(JSON.stringify({ status: 'success', row: rowNum - 1 }))
      .setMimeType(ContentService.MimeType.JSON);

  } catch (error) {
    return ContentService
      .createTextOutput(JSON.stringify({ status: 'error', message: error.toString() }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}

function doGet(e) {
  return ContentService
    .createTextOutput(JSON.stringify({ status: 'ok', message: 'SofaSpa API Ready' }))
    .setMimeType(ContentService.MimeType.JSON);
}

function getOrCreateSheet() {
  let ss;
  if (SPREADSHEET_ID && SPREADSHEET_ID !== 'YOUR_SPREADSHEET_ID_HERE') {
    ss = SpreadsheetApp.openById(SPREADSHEET_ID);
  } else {
    ss = SpreadsheetApp.getActiveSpreadsheet();
  }
  let sheet = ss.getSheetByName(SHEET_NAME);
  if (!sheet) {
    sheet = ss.insertSheet(SHEET_NAME);
  }
  return sheet;
}
