/**
 * Ex Libris — Conector rápido para Google Sheets (Apps Script)
 *
 * Instalación en 2 minutos (sin Google Cloud Console ni OAuth):
 * 1. Abrí tu hoja de cálculo en Google Sheets.
 * 2. Entrá en Extensiones -> Apps Script.
 * 3. Borrá el contenido actual, pegá este código y guardalo (Ctrl+S).
 * 4. Tocá Implementar -> Nueva implementación -> Aplicación web:
 *    - Ejecutar como: Yo
 *    - Quién tiene acceso: Cualquier persona
 * 5. Copiá la URL que termina en /exec y pegala en Ex Libris -> Google Drive.
 *
 * Opcional: si querés exigir una clave secreta, escribila en SECRET_TOKEN.
 */
const SECRET_TOKEN = '';

const HEADERS = [
  'Código',
  'Título',
  'Autor',
  'Editorial',
  'Lugar',
  'Año',
  'Número de edición',
  'ISBN',
  'Idioma',
  'Cantidad de páginas',
  'Colección',
  'Observaciones',
];

function jsonResponse(payload) {
  return ContentService
    .createTextOutput(JSON.stringify(payload))
    .setMimeType(ContentService.MimeType.JSON);
}

function isAuthorized(token) {
  if (!SECRET_TOKEN) return true;
  return String(token || '') === SECRET_TOKEN;
}

function getTargetSheet() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sheet = ss.getSheets()[0];
  if (!sheet) {
    sheet = ss.insertSheet('Biblioteca');
  }
  return { ss, sheet };
}

function doGet(e) {
  try {
    const params = (e && e.parameter) || {};
    if (!isAuthorized(params.token)) {
      return jsonResponse({ ok: false, error: 'Clave secreta incorrecta.' });
    }

    const { ss, sheet } = getTargetSheet();
    const action = params.action || 'get';

    if (action === 'ping') {
      return jsonResponse({
        ok: true,
        spreadsheetTitle: ss.getName(),
        spreadsheetUrl: ss.getUrl(),
        rowCount: Math.max(0, sheet.getLastRow() - 1),
      });
    }

    const lastRow = sheet.getLastRow();
    const rows = lastRow > 0
      ? sheet.getRange(1, 1, lastRow, Math.max(HEADERS.length, sheet.getLastColumn())).getValues()
      : [];

    return jsonResponse({
      ok: true,
      spreadsheetTitle: ss.getName(),
      spreadsheetUrl: ss.getUrl(),
      rows: rows,
    });
  } catch (err) {
    return jsonResponse({ ok: false, error: String(err && err.message ? err.message : err) });
  }
}

function doPost(e) {
  try {
    const raw = (e && e.postData && e.postData.contents) ? e.postData.contents : '{}';
    const body = JSON.parse(raw);

    if (!isAuthorized(body.token)) {
      return jsonResponse({ ok: false, error: 'Clave secreta incorrecta.' });
    }

    const rows = Array.isArray(body.rows) ? body.rows : [];
    const { ss, sheet } = getTargetSheet();

    sheet.clearContents();
    if (rows.length > 0) {
      const colCount = rows[0].length || HEADERS.length;
      sheet.getRange(1, 1, rows.length, colCount).setValues(rows);
      sheet.setFrozenRows(1);
    } else {
      sheet.getRange(1, 1, 1, HEADERS.length).setValues([HEADERS]);
      sheet.setFrozenRows(1);
    }

    return jsonResponse({
      ok: true,
      spreadsheetTitle: ss.getName(),
      spreadsheetUrl: ss.getUrl(),
      count: Math.max(0, rows.length - 1),
    });
  } catch (err) {
    return jsonResponse({ ok: false, error: String(err && err.message ? err.message : err) });
  }
}
