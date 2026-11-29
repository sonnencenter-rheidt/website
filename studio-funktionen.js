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
  var eingabe = document.getElementById('aufladung');
  var euro = new Intl.NumberFormat('de-DE', { style: 'currency', currency: 'EUR' });
  function rechnen() {
    var cent = Math.round(Number(eingabe.value) * 100);
    document.getElementById('auflade-wert').textContent = euro.format(cent / 100);
    document.getElementById('guthaben-wert').textContent = euro.format(Math.round(cent * 1.1) / 100);
    eingabe.setAttribute('aria-valuetext', euro.format(cent / 100) + ' aufladen, ' + euro.format(Math.round(cent * 1.1) / 100) + ' Guthaben');
  }
  eingabe.addEventListener('input', rechnen);
  rechnen();
  var testdatum = /^(localhost|127\.0\.0\.1)$/.test(location.hostname) ? new URLSearchParams(location.search).get('testdatum') : null;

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
    status.querySelector('span').textContent = text;
    status.classList.toggle('zu', !offen);
    var kopf = document.getElementById('kopf-status');
    kopf.textContent = text;
    kopf.classList.toggle('zu', !offen);
  }
  statusAktualisieren();
  setInterval(statusAktualisieren, 30000);
  document.addEventListener('visibilitychange', function () { if (!document.hidden) statusAktualisieren(); });
})();
