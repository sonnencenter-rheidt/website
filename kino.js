/* Gemeinsame Funktionen aller Seiten im Kino-Stil. Zeiten, Sondertage und Aktionen kommen aus daten.js. */
{
  const $ = i => document.getElementById(i), S = window.STUDIO || {};
  const test = /^(localhost|127\.0\.0\.1)$/.test(location.hostname) && new URLSearchParams(location.search).get("testdatum");
  const d = test ? new Date(test + "T12:00:00") : new Date();
  const iso = d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
  const ruhig = matchMedia("(prefers-reduced-motion:reduce)").matches;

  /* Kopf wird beim Scrollen schmal */
  const kopf = document.querySelector(".kopf"), schmal = () => kopf.classList.toggle("klein", scrollY > 60);
  addEventListener("scroll", schmal, { passive: true }); schmal();

  /* Auftakt auf der Startseite: die Sonne im Logo geht auf, dann wandert das Logo nach oben. Nur beim Ankommen von aussen, ohne etwas im Browser zu speichern. */
  const logo = document.querySelector(".marke"), vorhang = document.querySelector(".auftakt");
  let gesehen = false;
  if (vorhang) { const art = (performance.getEntriesByType("navigation")[0] || {}).type; gesehen = document.referrer.startsWith(location.origin) || art === "reload" || art === "back_forward"; }
  if (!ruhig && vorhang && !gesehen && scrollY < 60) {
    const r = logo.getBoundingClientRect(), g = Math.min(innerWidth * .78, 620) / r.width;
    const mitte = `translate(${innerWidth / 2 - r.left - r.width / 2}px,${innerHeight / 2 - r.top - r.height / 2}px)`;
    logo.classList.add("geht-auf", "ganz");
    logo.animate([
      { transform: `${mitte} scale(${g * .97})` },
      { transform: `${mitte} scale(${g})`, offset: .68, easing: "cubic-bezier(.65,0,.15,1)" },
      { transform: "none" }
    ], { duration: 4200, fill: "backwards" });
    vorhang.animate([{ opacity: 1, visibility: "visible" }, { opacity: 1, visibility: "visible", offset: .66 }, { opacity: 0, visibility: "visible" }], { duration: 4000 });
    vorhang.animate([{ opacity: 0, transform: "scale(.35)" }, { opacity: 1, transform: "none" }], { duration: 2300, easing: "ease-out", pseudoElement: "::after" });
    document.querySelectorAll(".kopf nav,.menue,.vorspann,.ton,.aktuell,.balken,.ruf").forEach(e => e.animate([{ opacity: 0 }, { opacity: 0, offset: .78 }, { opacity: 1 }], { duration: 5000 }));
    const f = document.getElementById("film"); if (f) setTimeout(() => { f.currentTime = 0; }, 2500);
    addEventListener("scroll", () => { if (scrollY > 30) document.querySelectorAll(".marke,.auftakt,.kopf nav,.menue,.vorspann,.ton,.aktuell,.balken,.ruf").forEach(e => e.getAnimations().forEach(a => { if (!a.animationName) a.finish(); })); }, { passive: true });
  } else if (!ruhig) logo.classList.add("geht-auf");

  /* Im Abspann geht die Sonne noch einmal auf */
  const ende = document.querySelector(".abspann>img");
  if (ende) {
    const s = document.createElement("div"), l = logo.querySelector("svg").cloneNode(true);
    s.className = "schluss"; l.setAttribute("viewBox", "270 228 1000 562"); l.setAttribute("aria-label", "Sonnencenter Rheidt, enjoy your sunshine");
    s.append(l); ende.replaceWith(s);
    if (!ruhig) new IntersectionObserver((e, io) => { if (e[0].isIntersecting) { s.classList.add("geht-auf", "ganz"); io.disconnect(); } }, { threshold: .4 }).observe(s);
  }

  /* Menü am Handy */
  const menue = $("menueknopf"), nav = $("menue");
  const schalten = auf => {
    nav.classList.toggle("offen", auf);
    menue.parentElement.classList.toggle("auf", auf);
    menue.setAttribute("aria-expanded", auf);
    menue.textContent = auf ? "Schließen" : "Menü";
    document.documentElement.style.overflow = auf ? "hidden" : "";
  };
  menue.addEventListener("click", () => schalten(!nav.classList.contains("offen")));
  nav.addEventListener("click", e => { if (e.target.closest("a")) schalten(false); });
  addEventListener("keydown", e => { if (e.key === "Escape" && nav.classList.contains("offen")) { schalten(false); menue.focus(); } });
  matchMedia("(min-width:1241px)").addEventListener("change", () => schalten(false));

  /* Film: hochkant fürs Handy, quer für den PC */
  const film = $("film");
  if (film) {
    const art = matchMedia("(max-aspect-ratio:1/1)").matches ? "h" : "q";
    film.poster = "img/kino-" + art + ".jpg";
    film.src = "img/kino-" + art + ".mp4";
    const pause = $("pause"), beschriften = () => { pause.textContent = film.paused ? "Film abspielen" : "Film anhalten"; document.body.classList.toggle("steht", film.paused); };
    film.addEventListener("play", beschriften); film.addEventListener("pause", beschriften);
    pause.addEventListener("click", () => film.paused ? film.play().catch(() => {}) : film.pause());
    if (ruhig) { film.autoplay = false; film.pause(); beschriften(); } else film.play().catch(beschriften);
  }

  /* Öffnungszeiten und Sondertage */
  const T = ["Sonntag", "Montag", "Dienstag", "Mittwoch", "Donnerstag", "Freitag", "Samstag"], Z = S.zeiten || {};
  const kurz = z => z ? z.map(t => t.replace(":00", "")).join("–") + " Uhr" : "geschlossen";
  const sonder = (S.sondertage || []).find(s => s.datum === iso), heute = sonder ? sonder.zeit : Z[d.getDay()];
  if (Z[1]) {
    if ($("heute")) $("heute").innerHTML = "Heute <b>" + kurz(heute) + "</b>";
    if ($("zeiten")) $("zeiten").innerHTML = [1, 2, 3, 4, 5, 6, 0].map(t => `<div class="${t === d.getDay() ? "heute" : ""}"><dt>${T[t]}</dt><dd>${kurz(t === d.getDay() ? heute : Z[t])}</dd></div>`).join("");
  }
  const bald = (S.sondertage || []).filter(s => s.datum >= iso).slice(0, 3);
  if (bald.length && $("sonder")) {
    const p = document.createElement("p");
    p.textContent = "Besondere Tage: " + bald.map(s => s.name + " " + kurz(s.zeit)).join(", ") + ".";
    $("sonder").after(p);
  }
  if (iso < "2027-01-02") document.querySelectorAll(".presso-start").forEach(e => e.textContent = "Ab 02.01.2027");

  /* Offen oder zu? */
  if ($("heute") && Z[1]) {
    const min = d.getHours() * 60 + d.getMinutes(), m = t => +t.slice(0, 2) * 60 + +t.slice(3), uhr = t => t.replace(":00", "") + " Uhr";
    const offen = heute && min >= m(heute[0]) && min < m(heute[1]);
    let text = offen ? "Jetzt geöffnet bis " + uhr(heute[1]) : heute && min < m(heute[0]) ? "Heute geöffnet ab " + uhr(heute[0]) : "";
    for (let i = 1; !text && i < 8; i++) {
      const n = new Date(d.getFullYear(), d.getMonth(), d.getDate() + i), k = n.getFullYear() + "-" + String(n.getMonth() + 1).padStart(2, "0") + "-" + String(n.getDate()).padStart(2, "0");
      const s = (S.sondertage || []).find(x => x.datum === k), z = s ? s.zeit : Z[n.getDay()];
      if (z) text = "Wieder geöffnet " + (i === 1 ? "morgen" : T[n.getDay()]) + " ab " + uhr(z[0]);
    }
    $("heute").innerHTML = `<i class="lampe${offen ? " an" : ""}"></i><b>${text}</b>`;
  }

  /* Laufschrift unter dem Startfilm */
  const zeilen = (S.laufschrift || []).filter(x => x.von <= iso && iso <= x.bis).map(x => x.text), lauf = $("lauf");
  if (lauf && zeilen.length) {
    const reihe = () => { const r = document.createElement("p"); zeilen.forEach(t => { const s = document.createElement("span"); s.textContent = t; r.append(s); }); return r; };
    const zweite = reihe(); zweite.setAttribute("aria-hidden", "true");
    lauf.firstElementChild.append(reihe(), zweite);
    lauf.style.setProperty("--dauer", Math.max(40, zeilen.join(" ").length * .22) + "s"); lauf.hidden = false;
  }

  /* Produktstreifen laeuft endlos: Bilder einmal verdoppeln */
  const spur = document.querySelector(".spur");
  if (spur && !ruhig) { const z = spur.firstElementChild.cloneNode(true); z.setAttribute("aria-hidden", "true"); z.querySelectorAll("a").forEach(a => a.tabIndex = -1); spur.append(z); spur.classList.add("laeuft"); }

  /* Laufende Aktionen: Hinweis im Startfilm und im Menü, darunter als große Trailer */
  const aktionen = (S.aktionen || []).filter(x => x.von <= iso && iso <= x.bis);
  if (aktionen.length) $("menueaktion").hidden = false;
  if (aktionen.length && $("aktuell")) {
    $("aktuell").hidden = false;
    aktionen.slice(0, 3).forEach((a, i) => {
      const l = document.createElement("a"), n = document.createElement("span"), w = document.createElement("small");
      l.href = "#aktion-" + (i + 1); n.textContent = a.titel;
      w.textContent = a.band || "bis " + a.bis.slice(8) + "." + a.bis.slice(5, 7) + ".";
      l.append(n, w); $("aktuell").append(l);
    });
  }
  if ($("trailer")) aktionen.forEach((a, i) => {
    const t = document.createElement("section");
    t.className = "trailer";
    t.id = "aktion-" + (i + 1);
    t.innerHTML = '<img alt=""><div><small></small><h2></h2><p></p><a class="knopf" href="tel:+4922089337181"></a></div>';
    const q = s => t.querySelector(s);
    q("img").src = a.bild; q("img").alt = a.bildtext || a.titel;
    q("small").textContent = "Aktuell im Studio: " + a.kicker; q("h2").textContent = a.titel; q("p").textContent = a.text;
    q("a").textContent = a.knopf || "Anrufen: 02208 9337181";
    $("trailer").append(t);
  });


  /* Produktfilme laufen nur, solange sie zu sehen sind */
  const vs = document.querySelectorAll("video.autovideo");
  if (matchMedia("(max-width:860px)").matches) vs.forEach(v => { if (v.dataset.hoch) v.poster = v.dataset.hoch; });
  if (vs.length) {
    if (ruhig) vs.forEach(v => v.controls = true);
    else {
      const io = new IntersectionObserver(l => l.forEach(e => e.isIntersecting ? e.target.play().catch(() => {}) : e.target.pause()), { threshold: .25 });
      vs.forEach(v => io.observe(v));
    }
  }
}
