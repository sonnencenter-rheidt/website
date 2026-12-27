(function () {
  'use strict';
  document.querySelectorAll('.termin-wege a[href^="mailto:"]').forEach(function (a) {
    var adresse = new URL(a.href);
    var leistung = adresse.searchParams.get('subject').replace('Terminanfrage ', '');
    var text = 'Hallo Sonnencenter Rheidt,\n\nich möchte einen Termin für ' + leistung + ' anfragen.\n\nWunschtag und Uhrzeit: \nAlternative: \nMein Name: \nRückrufnummer (optional): \n\nVielen Dank!\n\nMir ist bekannt, dass mein Termin erst nach eurer Bestätigung feststeht.';
    // Mailprogramme erwarten Prozentkodierung statt Formular-Pluszeichen.
    a.href = 'mailto:sonnencenter-rheidt@outlook.de?subject=' +
      encodeURIComponent('Terminanfrage ' + leistung) + '&body=' +
      encodeURIComponent(text.replace(/\n/g, '\r\n'));
  });
  document.querySelectorAll('[data-pflege-oeffnen]').forEach(function (a) {
    a.addEventListener('click', function () { document.querySelector('.pflege-mehr').open = true; });
  });
  var testdatum = /^(localhost|127\.0\.0\.1)$/.test(location.hostname) ? new URLSearchParams(location.search).get('testdatum') : null;
  function berlinHeute() {
    var t = {};
    new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/Berlin', year: 'numeric', month: '2-digit', day: '2-digit' }).formatToParts(new Date()).forEach(function (p) { t[p.type] = p.value; });
    return t.year + '-' + t.month + '-' + t.day;
  }
  // Suncard-Stufen gelten ab 01.01.2027, davor der bisherige 10-%-Rechner.
  var stufenAktiv = (/^\d{4}-\d\d-\d\d$/.test(testdatum || '') ? testdatum : berlinHeute()) >= '2027-01-01';
  document.querySelectorAll('[data-modus]').forEach(function (e) {
    e.hidden = e.getAttribute('data-modus') !== (stufenAktiv ? 'stufen' : 'alt');
  });
  var eingabe = document.getElementById('aufladung');
  var euro = new Intl.NumberFormat('de-DE', { style: 'currency', currency: 'EUR' });
  function rechnen() {
    var cent = Math.round(Number(eingabe.value) * 100);
    document.getElementById('auflade-wert').textContent = euro.format(cent / 100);
    document.getElementById('guthaben-wert').textContent = euro.format(Math.round(cent * 1.1) / 100);
    eingabe.setAttribute('aria-valuetext', euro.format(cent / 100) + ' aufladen, ' + euro.format(Math.round(cent * 1.1) / 100) + ' Guthaben');
  }
  if (eingabe) {
  eingabe.addEventListener('input', rechnen);
  rechnen();
  }

  // Freigegebene Stufentabelle: Aufladung -> Bonus (Zwischenbetraege = Bonus der Stufe darunter)
  var STUFEN = [[20, 2, 'Bronze'], [30, 3, 'Bronze'], [40, 4, 'Bronze'], [50, 6, 'Silber'], [60, 7, 'Silber'], [70, 9, 'Silber'], [80, 11, 'Silber'], [90, 13, 'Silber'], [100, 15, 'Gold'], [150, 25, 'Gold'], [200, 40, 'Platin']];
  var NAECHSTE = { Bronze: 'Silber', Silber: 'Gold', Gold: 'Platin' };
  var regler = document.getElementById('stufen-regler');
  function stufenRechnen() {
    var b = Number(regler.value), i = 0;
    STUFEN.forEach(function (s, k) { if (s[0] <= b) i = k; });
    var bonus = STUFEN[i][1], name = STUFEN[i][2], next = STUFEN[i + 1];
    var abz = document.getElementById('st-abzeichen');
    abz.textContent = name;
    abz.className = 'abz abz-' + name.toLowerCase().replace('ü', 'ue');
    document.getElementById('st-auflade').textContent = b + ' €';
    document.getElementById('st-guthaben').textContent = (b + bonus) + ' €';
    document.getElementById('st-geschenkt').textContent = '+' + bonus + ' € geschenkt';
    var satz;
    if (!next) satz = 'Das ist unsere höchste Stufe: Platin mit 40 € Sonne extra.';
    else if (next[2] !== name) satz = 'Ab ' + next[0] + ' € bist du ' + next[2] + ' – dann schenken wir dir ' + next[1] + ' € Sonne.';
    else satz = 'Mit ' + (next[0] - b) + ' € mehr bekommst du +' + (next[1] - bonus) + ' € extra.';
    document.getElementById('st-anreiz').textContent = satz;
    regler.setAttribute('aria-valuetext', b + ' € aufladen, ' + (b + bonus) + ' € Guthaben, Stufe ' + name);
  }
  if (regler) {
  regler.addEventListener('input', stufenRechnen);
  stufenRechnen();
  }

  function statusAktualisieren() {
    var teile = {};
    new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/Berlin', year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' }).formatToParts(new Date()).forEach(function (p) { teile[p.type] = p.value; });
    var datum = testdatum || teile.year + '-' + teile.month + '-' + teile.day;
    var tag = new Date(datum + 'T12:00:00Z').getUTCDay();
    var daten = window.STUDIO || {};
    var sondertag = (daten.sondertage || []).find(function (s) { return s.datum === datum; });
    var zeit = sondertag ? sondertag.zeit : (daten.zeiten || {})[tag];
    var minuten = Number(teile.hour) * 60 + Number(teile.minute);
    function m(t) { var x = t.split(':'); return Number(x[0]) * 60 + Number(x[1]); }
    function u(t) { return t.replace(':00', ''); }
    var offen = zeit && minuten >= m(zeit[0]) && minuten < m(zeit[1]);
    var text = !zeit ? 'Heute geschlossen' : offen ? 'Heute bis ' + u(zeit[1]) + ' Uhr geöffnet' : minuten < m(zeit[0]) ? 'Heute ab ' + u(zeit[0]) + ' Uhr geöffnet' : 'Heute bereits geschlossen';
    if (sondertag) text += ' · ' + sondertag.name;
    var status = document.getElementById('status');
    if (status) {
    status.querySelector('span').textContent = text;
    status.classList.toggle('zu', !offen);
    }
    var kopf = document.getElementById('kopf-status');
    if (!kopf) return;
    kopf.textContent = text;
    kopf.classList.toggle('zu', !offen);
  }
  statusAktualisieren();
  setInterval(statusAktualisieren, 30000);
  document.addEventListener('visibilitychange', function () { if (!document.hidden) statusAktualisieren(); });
})();
