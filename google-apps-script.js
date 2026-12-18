// =====================================================================
// SCRIPT DEL FOGLIO GOOGLE — versione 3.1 (con email di riepilogo)
// Incollalo in Estensioni -> Apps Script del tuo Google Sheet (al posto
// di quello vecchio), salva, poi: Esegui il deployment -> Gestisci
// deployment -> matita (Modifica) -> Versione: "Nuova versione" -> Esegui
// il deployment. Così l'URL /exec resta LO STESSO e non devi cambiarlo
// nell'app.
//
// Cosa fa in più rispetto alla versione 1:
//  - aggiorna "Pagato" quando lo spunti nell'app
//  - cancella la riga quando elimini un'iscrizione/ordine nell'app
//  - "Riscrivi il foglio con i dati attuali" (pulsante nell'Area staff)
//  - aggiunge da solo le colonne nuove (es. "ID") ai fogli già esistenti
//  - mette in fila le richieste contemporanee (niente righe mischiate)
//  - versione 3: manda in automatico la mail di riepilogo a chi si iscrive
//    (parte dal tuo account Google; limite gratuito: circa 100 email al giorno).
//    LA PRIMA VOLTA: scegli la funzione "autorizzaEmail" in alto, premi
//    Esegui e dai il permesso a Google di inviare email a tuo nome.
//  - versione 3.1: schede sempre in ordine (Iscrizioni, poi Ordini gadget)
//    e "Riscrivi il foglio" toglie anche i formati sbagliati (es. date al
//    posto dei prezzi).
// =====================================================================

function doPost(e) {
  try {
    if (!e || !e.postData || !e.postData.contents) {
      return jsonResponse({ ok: false, error: "Nessun dato POST ricevuto" });
    }
    var data = JSON.parse(e.postData.contents);

    // Una richiesta alla volta: evita che due iscrizioni insieme si pestino i piedi
    var mailToSend = null;
    var lock = LockService.getScriptLock();
    lock.waitLock(30000);
    try {
      var ss = SpreadsheetApp.getActiveSpreadsheet();
      var sheetName = data._sheet || "Risposte";
      var sheet = getOrderedSheet(ss, sheetName);
      var action = data._action || "add";

      if (action === "add") { addRow(sheet, data); mailToSend = data._email; }
      else if (action === "update") updateRows(sheet, data);
      else if (action === "delete") deleteRows(sheet, data);
      else if (action === "replaceAll") { replaceAll(sheet, data._rows || []); sortSheets(ss); }
      else return jsonResponse({ ok: false, error: "Azione sconosciuta: " + action });
    } finally {
      lock.releaseLock();
    }
    sendSummaryEmail(mailToSend);   // fuori dalla coda: non rallenta le altre iscrizioni
    return jsonResponse({ ok: true });
  } catch (error) {
    console.error(error);
    return jsonResponse({ ok: false, error: error.message });
  }
}

// Invia la mail di riepilogo, se l'app l'ha chiesta (campo "_email")
function sendSummaryEmail(mail) {
  if (!mail || !mail.to || !mail.body) return;
  try {
    var options = { name: mail.name || "Mezzosangue" };
    if (mail.replyTo) options.replyTo = mail.replyTo;
    MailApp.sendEmail(String(mail.to), String(mail.subject || "Riepilogo iscrizione"), String(mail.body), options);
  } catch (err) {
    console.error("Email non inviata: " + err);
  }
}

// Esegui questa funzione UNA VOLTA dall'editor per dare il permesso di inviare email.
// Ti arriverà una mail di prova.
function autorizzaEmail() {
  var me = Session.getEffectiveUser().getEmail();
  MailApp.sendEmail(me, "Prova email Mezzosangue", "Se leggi questa mail, l'invio automatico del riepilogo funziona.");
  Logger.log("Email di prova inviata a " + me + ". Email rimaste oggi: " + MailApp.getRemainingDailyQuota());
}

// Ordine delle schede: prima le iscrizioni, poi gli ordini gadget, poi il resto
var SHEET_ORDER = ["Iscrizioni", "Ordini gadget"];
function getOrderedSheet(ss, name) {
  var sheet = ss.getSheetByName(name);
  if (!sheet) {
    var pos = SHEET_ORDER.indexOf(name);
    if (pos === -1) pos = ss.getSheets().length;
    var before = 0;
    for (var i = 0; i < pos; i++) if (ss.getSheetByName(SHEET_ORDER[i])) before++;
    sheet = ss.insertSheet(name, before);
  }
  return sheet;
}
function sortSheets(ss) {
  var pos = 1;
  SHEET_ORDER.forEach(function (n) {
    var sh = ss.getSheetByName(n);
    if (sh) { ss.setActiveSheet(sh); ss.moveActiveSheet(pos); pos++; }
  });
}

// Campi "veri" (esclude quelli tecnici che iniziano con _)
function fieldKeys(data) {
  return Object.keys(data).filter(function (k) { return k.charAt(0) !== "_"; });
}

// Restituisce le intestazioni, aggiungendo in fondo quelle che mancano
function ensureHeader(sheet, keys) {
  if (sheet.getLastRow() === 0 || sheet.getLastColumn() === 0) {
    sheet.getRange(1, 1, 1, keys.length).setValues([keys]);
    return keys.slice();
  }
  var header = sheet.getRange(1, 1, 1, sheet.getLastColumn()).getValues()[0];
  var missing = keys.filter(function (k) { return header.indexOf(k) === -1; });
  if (missing.length) {
    sheet.getRange(1, header.length + 1, 1, missing.length).setValues([missing]);
    header = header.concat(missing);
  }
  return header;
}

// L'ID va scritto come testo, altrimenti Google lo potrebbe trasformare in numero
function cellValue(key, value) {
  if (value === undefined || value === null) return "";
  if (key === "ID") return "'" + value;
  return value;
}

function addRow(sheet, data) {
  var header = ensureHeader(sheet, fieldKeys(data));
  var row = header.map(function (h) { return cellValue(h, data[h]); });
  sheet.appendRow(row);
}

// Trova le righe (numeri di riga) che appartengono a quell'iscrizione/ordine
function findRows(sheet, data) {
  var lastRow = sheet.getLastRow(), lastCol = sheet.getLastColumn();
  if (lastRow < 2) return [];
  var header = sheet.getRange(1, 1, 1, lastCol).getValues()[0];
  var values = sheet.getRange(2, 1, lastRow - 1, lastCol).getValues();
  var idCol = header.indexOf("ID");
  var tsCol = data._tsColumn ? header.indexOf(data._tsColumn) : -1;
  var tsTime = data._timestamp ? new Date(data._timestamp).getTime() : NaN;
  var rows = [];
  for (var i = 0; i < values.length; i++) {
    var r = values[i];
    var rowId = idCol >= 0 ? String(r[idCol]) : "";
    if (rowId && rowId === String(data._id)) { rows.push(i + 2); continue; }
    // Righe vecchie senza ID: le riconosce dalla data di iscrizione/ordine
    if (!rowId && tsCol >= 0 && data._timestamp) {
      var v = r[tsCol];
      var same = v instanceof Date ? v.getTime() === tsTime : String(v) === String(data._timestamp);
      if (same) rows.push(i + 2);
    }
  }
  return rows;
}

function updateRows(sheet, data) {
  var keys = fieldKeys(data);
  var header = ensureHeader(sheet, keys);
  findRows(sheet, data).forEach(function (rowNum) {
    keys.forEach(function (k) {
      sheet.getRange(rowNum, header.indexOf(k) + 1).setValue(cellValue(k, data[k]));
    });
  });
}

function deleteRows(sheet, data) {
  var rows = findRows(sheet, data);
  for (var i = rows.length - 1; i >= 0; i--) sheet.deleteRow(rows[i]);
}

// Svuota il foglio e lo riscrive da capo con i dati dell'app
function replaceAll(sheet, rows) {
  sheet.clear();   // contenuto E formati (così un prezzo non resta mostrato come data)
  if (!rows.length) return;
  var header = [];
  rows.forEach(function (r) {
    Object.keys(r).forEach(function (k) { if (header.indexOf(k) === -1) header.push(k); });
  });
  var matrix = [header].concat(rows.map(function (r) {
    return header.map(function (h) { return cellValue(h, r[h]); });
  }));
  sheet.getRange(1, 1, matrix.length, header.length).setValues(matrix);
}

function jsonResponse(data) {
  return ContentService
    .createTextOutput(JSON.stringify(data))
    .setMimeType(ContentService.MimeType.JSON);
}

// --------------------------------------------------
// TEST MANUALE: esegui testDoPost() (NON doPost).
// Aggiunge una riga di prova, la segna come pagata e poi la cancella:
// alla fine il foglio deve restare com'era. Guarda il "Log di esecuzione".
// --------------------------------------------------
function testDoPost() {
  var ts = new Date().toISOString();
  var base = { _sheet: "Iscrizioni", _id: "test123", _timestamp: ts, _tsColumn: "Data iscrizione" };
  var steps = [
    Object.assign({}, TEST_ROW, { _sheet: "Iscrizioni", ID: "test123", "Data iscrizione": ts }),
    Object.assign({}, base, { _action: "update", "Pagato": "Sì" }),
    Object.assign({}, base, { _action: "delete" })
  ];
  steps.forEach(function (d, i) {
    var res = doPost({ postData: { contents: JSON.stringify(d) } });
    Logger.log("Passo " + (i + 1) + ": " + res.getContent());
  });
}

var TEST_ROW = {
  "Edizione": "Settembre", "Cognome": "Rossi", "Nome": "Mario", "Email": "mario.rossi@test.it",
  "Clan": "Mezzosangue", "Staff": "No", "Tenda": "Tenda propria", "Opzione serata": "Pernotto e cena",
  "Partecipazione": "Partecipo", "Aiuto": "Cucina", "Totale (€)": 30, "Metodo di pagamento": "PayPal", "Pagato": "No"
};
