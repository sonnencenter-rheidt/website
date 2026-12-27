/* ============================================================
   SONNENCENTER RHEIDT – Website-Daten
   Diese Datei pflegt Claude. Alles mit "von/bis" erscheint
   und verschwindet automatisch am richtigen Tag.
   Öffnungszeiten werden regelmäßig mit dem Google-Profil abgeglichen.
   ============================================================ */
window.STUDIO = {
  stand: "2026-11-30",

  /* Reguläre Öffnungszeiten (0 = Sonntag … 6 = Samstag) – Quelle: Google-Profil */
  zeiten: {
    1: ["10:00", "19:00"], 2: ["10:00", "19:00"], 3: ["10:00", "19:00"],
    4: ["10:00", "19:00"], 5: ["10:00", "19:00"], 6: ["10:00", "18:00"],
    0: ["10:00", "15:00"]
  },

  /* Besondere Tage – Quelle: Google-Profil („Spezielle Öffnungszeiten“) */
  sondertage: [
    { datum: "2026-12-24", name: "Heiligabend", zeit: ["10:00", "15:00"] },
    { datum: "2026-12-25", name: "1. Weihnachtstag", zeit: null },
    { datum: "2026-12-26", name: "2. Weihnachtstag", zeit: null },
    { datum: "2026-12-31", name: "Silvester", zeit: ["10:00", "15:00"] },
    { datum: "2027-01-01", name: "Neujahr", zeit: null }
  ],

  /* Laufschrift oben – erscheint nur im Zeitraum von/bis */
  laufschrift: [
    { von: "2026-11-26", bis: "2026-12-24", text: "Weihnachtsgeschenk gesucht? Gutscheine für Sonne, Nägel und Fußpflege – bei uns im Studio" },
    { von: "2026-12-04", bis: "2026-12-24", text: "Christmas Suncard: 49 € bezahlen, 60 € Guthaben erhalten – 04.12. bis 24.12.2026" },
    { von: "2026-12-07", bis: "2026-12-17", text: "Nägel vor den Feiertagen: letzte Termine bis Donnerstag, 17.12. – 02208 9337181" },
    { von: "2026-12-18", bis: "2027-01-01", text: "Silvester 10–15 Uhr geöffnet · Neujahr geschlossen · ab Samstag, 02.01., wieder wie gewohnt für dich da" },
    { von: "2026-12-10", bis: "2027-01-01", text: "Neu ab 02.01.2027: Pressotherapie – 30 Minuten Wohlfühlzeit für deine Beine (Wellness-Anwendung, keine medizinische Behandlung)" },
    { von: "2027-01-04", bis: "2027-01-11", text: "1 Jahr Sonnencenter am Montag, 11.01.: Jubiläums-Suncard mit bis zu 50 € geschenkt · 5-€-Gutschein für alle ohne Suncard · 20 % auf alle Taschen und Accessoires (09.–11.01.)" },
    { von: "2027-01-02", bis: "2027-01-31", text: "Neu bei uns: Pressotherapie – 30 Minuten Wohlfühlzeit für deine Beine (Wellness-Anwendung, keine medizinische Behandlung)" },
    /* ENTWURF 01.12.2026 – Suncard-Stufen ab 01.01.2027, Anzeige nach dem Jubiläum */
    { von: "2027-01-12", bis: "2027-01-31", text: "Neu: Suncard-Stufen Bronze, Silber, Gold und Platin – je mehr du auflädst, desto mehr Sonne schenken wir dir, bis zu 40 € extra" },
    { von: "2026-12-02", bis: "2027-12-31", text: "Neu: unser Aktions-Newsletter – keine Aktion mehr verpassen, jetzt unten auf der Seite anmelden" }
  ],

  /* Große Aktions-Kästen unter dem Startbild – erscheinen nur im Zeitraum von/bis.
     Preise nur bei freigegebenen Suncard-Aktionen. */
  aktionen: [
    { von: "2026-12-04", bis: "2026-12-24", kicker: "Nur bis Heiligabend", titel: "Christmas Suncard",
      text: "Du bezahlst 49 € und erhältst insgesamt 60 € Sonnenguthaben – 11 € geschenkt. Vom 04.12. bis 24.12.2026 direkt bei uns im Studio. Gültig für alle Sonnenbänke.",
      frist: "04.12. – 24.12.", bild: "img/aktion-christmas-suncard.jpg", bildtext: "Christmas Suncard im Sonnencenter Rheidt", knopf: "Fragen? Ruf uns an" },
    /* ENTWURF 01.12.2026 – Pressotherapie-Start (Preise von Sascha am 01.12. für Website/Mail freigegeben) */
    { von: "2026-12-14", bis: "2027-01-01", kicker: "Neu ab Samstag, 02.01.2027", band: "Neu ab 02.01.", titel: "Pressotherapie",
      text: "Ab Samstag, 02.01.2027: 30 Minuten zurücklehnen, während Luftkammern deine Beine sanft und rhythmisch massieren – für ein angenehm leichtes Gefühl in den Beinen. Eine Anwendung (30 Minuten) 29 €, die 10er-Karte 239 € – 51 € weniger als zehn Einzelanwendungen. Auch eine schöne Geschenkidee als Gutschein. Termin telefonisch oder per E-Mail. Wellness-Anwendung, keine medizinische Behandlung.",
      frist: "Neu ab 02.01.2027", bild: "img/aktion-pressotherapie.jpg", bildtext: "Pressotherapie im Sonnencenter Rheidt: Person liegt entspannt mit Luftkammer-Hose und Entspannungsbrille im grün beleuchteten Raum", knopf: "Termin anfragen: 02208 9337181" },
    { von: "2027-01-02", bis: "2027-01-31", kicker: "Neu im Studio", band: "Jetzt neu", titel: "Pressotherapie",
      text: "30 Minuten zurücklehnen, während Luftkammern deine Beine sanft und rhythmisch massieren – für ein angenehm leichtes Gefühl in den Beinen. Eine Anwendung (30 Minuten) 29 €, die 10er-Karte 239 € – 51 € weniger als zehn Einzelanwendungen. Auch eine schöne Geschenkidee als Gutschein. Termin telefonisch oder per E-Mail. Wellness-Anwendung, keine medizinische Behandlung.",
      frist: "Jetzt bei uns", bild: "img/aktion-pressotherapie.jpg", bildtext: "Pressotherapie im Sonnencenter Rheidt: Person liegt entspannt mit Luftkammer-Hose und Entspannungsbrille im grün beleuchteten Raum", knopf: "Termin anfragen: 02208 9337181" },
    /* ENTWURF 01.12.2026 – Jubiläums-Suncard Mo 11.01.2027 (Anzeige ab 04.01.) */
    { von: "2027-01-04", bis: "2027-01-11", kicker: "1 Jahr unter neuer Leitung", titel: "Wir feiern Jubiläum",
      text: "Am Montag, 11.01.2027, von 10 bis 19 Uhr feiern wir mit der Jubiläums-Suncard: 50 € aufladen und 60 € Sonnenguthaben erhalten, 100 € aufladen und 125 € erhalten oder 200 € aufladen und 250 € erhalten (neue Karte zzgl. 5 € Pfand). Du sonnst ohne Suncard? Dann schenken wir dir einen 5-€-Gutschein für deine nächste Besonnung ab 13 Minuten, einlösbar vom 12. bis 31.01., Montag bis Donnerstag. Gutschein nicht mit anderen Aktionen oder Suncard-Guthaben kombinierbar, keine Barauszahlung. Parken gleich um die Ecke.",
      frist: "Nur am Mo, 11.01.2027", bild: "img/aktion-jubilaeum-suncard.jpg", bildtext: "1 Jahr Sonnencenter Rheidt – Wir feiern am Montag, 11.01.", knopf: "Fragen? Ruf uns an" },
    /* Taschen 20 %, freigegeben 24.12.2026 */
    { von: "2027-01-04", bis: "2027-01-11", kicker: "Zum Jubiläum", band: "09.–11.01.", titel: "20 % auf alle Taschen",
      text: "Von Samstag, 09.01., bis Montag, 11.01.2027, bekommst du 20 % auf alle Taschen und Accessoires in unserem Regal, zum Beispiel auch auf Sonnenbrillen und Anhänger. Komm vorbei und such dir dein Lieblingsstück aus. Den Rabatt ziehen wir direkt an der Theke ab.",
      frist: "Sa 09.01. – Mo 11.01.", bild: "img/aktion-taschen.jpg", bildtext: "Regal mit Handtaschen im Sonnencenter Rheidt", knopf: "Fragen? Ruf uns an" },
    /* ENTWURF 01.12.2026 – Suncard-Stufen (Tabelle freigegeben SB-BUE-20261130-007), Anzeige 12.01.–31.01.2027 */
    { von: "2027-01-12", bis: "2027-01-31", kicker: "Neu: Suncard-Stufen", band: "Dauerhaft", titel: "Je mehr du auflädst, desto mehr Sonne",
      text: "Unsere Suncard hat jetzt vier Stufen: Bronze, Silber, Gold und Platin. Zum Beispiel 50 € aufladen und 56 € erhalten, 100 € aufladen und 115 € erhalten oder 200 € aufladen und 240 € erhalten – bis zu 40 € Sonne geschenkt. Neue Karte zzgl. 5 € Pfand, Aufladung direkt bei uns an der Theke. Parken gleich um die Ecke.",
      frist: "Ab 01.01.2027 bei uns", bild: "img/suncard.jpg", bildtext: "Suncard des Sonnencenter Rheidt in der Hand vor der Palmentapete", knopf: "Fragen? Ruf uns an" }
  ],

  /* Wenn gerade keine Aktion läuft */
  laufschrift_standard: [
    "Sonnen ohne Termin – einfach vorbeikommen",
    "Parken gleich um die Ecke · Marktstraße 33",
    "Persönliche Beratung für Einsteiger",
    "Kaffee in unserer Lounge"
  ]
};
