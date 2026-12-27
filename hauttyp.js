(function () {
  'use strict';
  /* 10 Fragen nach UVSV Anlage 1, Antwort 1–4 = Punkte 1–4. Es wird nichts gespeichert oder gesendet. */
  var FRAGEN = [
    ['Welchen Farbton hat deine ungebräunte Haut?', ['Rötlich', 'Weißlich', 'Leicht beige', 'Bräunlich']],
    ['Hast du Sommersprossen?', ['Ja, viele', 'Ja, einige', 'Ja, aber nur vereinzelt', 'Nein']],
    ['Wie reagiert deine Gesichtshaut auf die Sonne?', ['Sehr empfindlich, meist spannt sie', 'Empfindlich, teilweise spannt sie', 'Normal, sie spannt nur selten', 'Unempfindlich, sie spannt nie']],
    ['Wie lange kannst du im Frühsommer mittags bei wolkenlosem Himmel in der Sonne sein, ohne Sonnenbrand zu bekommen?', ['Weniger als 15 Minuten', '15 bis 25 Minuten', '25 bis 40 Minuten', 'Länger als 40 Minuten']],
    ['Wie reagiert deine Haut auf ein längeres Sonnenbad?', ['Immer mit Sonnenbrand', 'Meist mit Sonnenbrand', 'Oft mit Sonnenbrand', 'Selten oder nie mit Sonnenbrand']],
    ['Wie zeigt sich ein Sonnenbrand bei dir?', ['Kräftig rot, teils schmerzhaft mit Bläschen, danach schält sich die Haut', 'Deutlich rot, danach schält sich die Haut', 'Rot, danach schält sich die Haut manchmal', 'Selten oder nie rot, kein Schälen']],
    ['Bist du nach einem einzigen längeren Sonnenbad gebräunt?', ['Nie', 'Meist nicht', 'Oft', 'Meist']],
    ['Wie bräunst du nach mehreren Sonnenbädern?', ['Kaum oder gar nicht', 'Leicht', 'Nach und nach deutlicher', 'Schnell und tief']],
    ['Was ist deine natürliche Haarfarbe?', ['Rot bis rötlich blond', 'Hellblond bis blond', 'Dunkelblond bis braun', 'Dunkelbraun bis schwarz']],
    ['Welche Augenfarbe hast du?', ['Hellblau, hellgrau oder hellgrün', 'Blau, grau oder grün', 'Hellbraun oder dunkelgrau', 'Dunkelbraun']]
  ];
  var box = document.getElementById('ht'), punkte = [], nr = -1;
  function el(tag, klasse, text) { var e = document.createElement(tag); if (klasse) e.className = klasse; if (text) e.textContent = text; return e; }
  function knopf(text, klasse, fn) { var b = el('button', klasse, text); b.type = 'button'; b.addEventListener('click', fn); return b; }
  function link(text, href, klasse) { var a = el('a', klasse, text); a.href = href; return a; }
  function zeige() {
    var ersterAufruf = !box.dataset.los; box.dataset.los = '1';
    box.textContent = '';
    var titel;
    if (nr === -1) {
      titel = el('h2', '', 'Bist du mindestens 18 Jahre alt?'); box.append(titel);
      box.append(el('p', '', 'Sonnenbänke dürfen in Deutschland erst ab 18 genutzt werden.'));
      var a = el('div', 'ht-antworten');
      a.append(knopf('Ja, los geht’s', 'ht-antwort', function () { nr = 0; zeige(); }), knopf('Nein', 'ht-antwort', function () { nr = -2; zeige(); }));
      box.append(a);
    } else if (nr === -2) {
      titel = el('h2', '', 'Dann ist die Sonnenbank noch nichts für dich.'); box.append(titel);
      box.append(el('p', '', 'Unter 18 Jahren ist die Nutzung gesetzlich nicht erlaubt.'));
    } else if (nr < FRAGEN.length) {
      var f = FRAGEN[nr];
      box.append(el('div', 'ht-zahl', 'Frage ' + (nr + 1) + ' von ' + FRAGEN.length));
      var balken = el('div', 'ht-balken'), i = el('i'); i.style.width = (nr / FRAGEN.length * 100) + '%'; balken.append(i); box.append(balken);
      titel = el('h2', '', f[0]); box.append(titel);
      var liste = el('div', 'ht-antworten');
      f[1].forEach(function (t, k) { liste.append(knopf(t, 'ht-antwort', function () { punkte[nr] = k + 1; nr++; zeige(); })); });
      liste.append(knopf('Weiß ich nicht', 'ht-antwort ht-leise', function () { punkte[nr] = 1; nr++; zeige(); })); // Vorgabe UVSV: unbeantwortet = 1 Punkt
      box.append(liste);
      box.append(knopf('← Zurück', 'ht-zurueck', function () { nr--; zeige(); }));
    } else {
      var schnitt = punkte.reduce(function (s, p) { return s + p; }, 0) / FRAGEN.length;
      var typ = schnitt < 1.5 ? 1 : schnitt <= 2.5 ? 2 : schnitt < 3.5 ? 3 : 4; // genau 2,5 vorsichtig als Typ II
      box.append(el('div', 'ht-zahl', 'Dein Ergebnis'));
      titel = el('h2', '', 'Eher Hauttyp ' + ['I', 'II', 'III', 'IV'][typ - 1]); box.append(titel);
      var ak = el('div', 'actions');
      if (typ <= 2) {
        box.append(el('p', '', 'Deine Haut ist sehr sonnenempfindlich. Bei Hauttyp I und II wird von der Sonnenbank abgeraten.'));
        box.append(el('p', '', 'Eine Auszeit bekommst du bei uns trotzdem: mit Pressotherapie, Maniküre und Shellac oder Fußpflege.'));
        ak.append(link('Pressotherapie ansehen', 'pressotherapie.html', 'btn btn-gold'), link('Alle Leistungen', 'leistungen.html#leistungen', 'btn btn-line dunkel'));
      } else {
        box.append(el('p', '', 'Komm einfach ohne Termin vorbei. Wir prüfen deinen Hauttyp noch einmal gemeinsam und finden mit dir die passende Bank und eine sanfte Zeit für den Anfang.'));
        box.append(el('p', 'ht-achtung', 'Bitte sprich vorher mit uns oder deiner Ärztin oder deinem Arzt, wenn etwas davon auf dich zutrifft: aktueller Sonnenbrand, viele (mehr als 40) oder auffällige Muttermale, Hautkrankheiten, Hautkrebs bei dir oder deinen Eltern oder Kindern, häufige Sonnenbrände als Kind, ein geschwächtes Immunsystem oder Medikamente, die lichtempfindlich machen. Dann ist eher von der Sonnenbank abzuraten.'));
        ak.append(link('So läuft dein erster Besuch', 'leistungen.html#erster-besuch', 'btn btn-gold'), link('Anrufen', 'tel:+4922089337181', 'btn btn-line dunkel'));
      }
      box.append(ak);
      box.append(knopf('Noch einmal starten', 'ht-zurueck', function () { punkte = []; nr = -1; zeige(); }));
    }
    if (!ersterAufruf) { titel.tabIndex = -1; titel.focus({ preventScroll: true }); var y = box.getBoundingClientRect().top; if (y < 90 || y > 300) scrollBy(0, y - 170); }
  }
  zeige();
})();
