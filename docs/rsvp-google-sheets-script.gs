/**
 * ============================================================================
 * KALA INVITES — AUTO-SYNC RSVP GOOGLE SHEETS (Google Apps Script)
 * ============================================================================
 * Cara Setup (2 Menit per Klien):
 * 1. Buat Google Sheet baru di Google Drive personal (misal: "RSVP Clara & Daniel").
 * 2. Klik menu: Extensions -> Apps Script.
 * 3. Hapus semua kode bawaan, lalu paste seluruh isi file ini.
 * 4. Klik "Deploy" -> "New deployment":
 *    - Select type: "Web app"
 *    - Execute as: "Me"
 *    - Who has access: "Anyone"
 * 5. Klik "Deploy" -> Authorize -> Salin "Web app URL"
 *    (format: https://script.google.com/macros/s/.../exec).
 * 6. Tempel URL tersebut ke field "rsvp.webhookUrl" di data/clients/<slug>.json
 *    (atau lewat Kala Studio di /studio -> Tab New Client Config Builder).
 *
 * Selesai! Setiap tamu yang isi RSVP di /u/<slug> akan otomatis masuk ke Sheet.
 * ============================================================================
 */

const SHEET_NAME = "RSVP";
const HEADERS = [
  "Timestamp (WIB)",
  "Nama Tamu",
  "Kehadiran",
  "Jumlah Tamu",
  "Ucapan & Doa",
  "Slug Undangan",
];

function getOrCreateSheet_() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sheet = ss.getSheetByName(SHEET_NAME);
  if (!sheet) {
    sheet = ss.insertSheet(SHEET_NAME);
  }
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(HEADERS);
    sheet.getRange(1, 1, 1, HEADERS.length).setFontWeight("bold");
    sheet.setFrozenRows(1);
  }
  return sheet;
}

function formatWib_(isoString) {
  const d = isoString ? new Date(isoString) : new Date();
  return Utilities.formatDate(d, "Asia/Jakarta", "yyyy-MM-dd HH:mm:ss");
}

function doPost(e) {
  try {
    const raw = (e && e.postData && e.postData.contents) ? e.postData.contents : "{}";
    const data = JSON.parse(raw);

    const sheet = getOrCreateSheet_();
    const row = [
      formatWib_(data.timestamp),
      String(data.name || "").trim(),
      String(data.attendance || "hadir").trim(),
      Number(data.guests || 0),
      String(data.message || "").trim(),
      String(data.slug || "").trim(),
    ];

    sheet.appendRow(row);

    return ContentService.createTextOutput(
      JSON.stringify({ ok: true, synced: true })
    ).setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService.createTextOutput(
      JSON.stringify({ ok: false, error: String(err) })
    ).setMimeType(ContentService.MimeType.JSON);
  }
}

function doGet() {
  const sheet = getOrCreateSheet_();
  const values = sheet.getDataRange().getValues();
  const rows = values.slice(1).map(function (r) {
    return {
      timestamp: r[0],
      name: r[1],
      attendance: r[2],
      guests: r[3],
      message: r[4],
      slug: r[5],
    };
  });

  return ContentService.createTextOutput(
    JSON.stringify({ ok: true, count: rows.length, rows: rows.reverse() })
  ).setMimeType(ContentService.MimeType.JSON);
}
