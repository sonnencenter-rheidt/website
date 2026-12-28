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

  /* Auftakt auf der Startseite: Logo erscheint groß in der Mitte und wandert nach oben, einmal pro Besuch */
  const vorhang = document.querySelector(".auftakt");
  let gesehen = false;
  try { gesehen = sessionStorage.getItem("auftakt"); sessionStorage.setItem("auftakt", "1"); } catch (e) {}
  if (vorhang && !ruhig && !gesehen && scrollY < 60) {
    const logo = document.querySelector(".marke"), start = () => {
      const r = logo.getBoundingClientRect(), g = Math.min(innerWidth * .72, 560) / r.width;
      const mitte = `translate(${innerWidth / 2 - r.left - r.width / 2}px,${innerHeight / 2 - r.top - r.height / 2}px)`;
      logo.animate([
        { transform: `${mitte} scale(${g * .94})`, opacity: 0, easing: "ease-out" },
        { transform: `${mitte} scale(${g})`, opacity: 1, offset: .34 },
        { transform: `${mitte} scale(${g * 1.02})`, opacity: 1, offset: .62, easing: "cubic-bezier(.6,0,.2,1)" },
        { transform: "none", opacity: 1 }
      ], { duration: 3600, fill: "backwards" });
      vorhang.animate([{ opacity: 1, visibility: "visible" }, { opacity: 1, visibility: "visible", offset: .6 }, { opacity: 0, visibility: "visible" }], { duration: 3400 });
      document.querySelectorAll(".kopf nav,.menue,.vorspann,.ton,.ruf").forEach(e => e.animate([{ opacity: 0 }, { opacity: 0, offset: .75 }, { opacity: 1 }], { duration: 4200 }));
      const f = document.getElementById("film"); if (f) setTimeout(() => { f.currentTime = 0; }, 1900);
    }, bild = logo.querySelector("img");
    if (bild.complete) start(); else bild.addEventListener("load", start, { once: true });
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
  matchMedia("(min-width:1081px)").addEventListener("change", () => schalten(false));

  /* Film: hochkant fürs Handy, quer für den PC */
  const film = $("film");
  if (film) {
    const art = matchMedia("(max-aspect-ratio:1/1)").matches ? "h" : "q";
    film.poster = "img/kino-" + art + ".jpg";
    film.src = "img/kino-" + art + ".mp4";
    const pause = $("pause"), beschriften = () => pause.textContent = film.paused ? "Film abspielen" : "Film anhalten";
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

  /* Laufende Aktionen als große Trailer */
  if ($("trailer")) for (const a of (S.aktionen || []).filter(x => x.von <= iso && iso <= x.bis)) {
    const t = document.createElement("section");
    t.className = "trailer";
    t.innerHTML = '<img alt=""><div><small></small><h2></h2><p></p><a class="knopf" href="tel:+4922089337181"></a></div>';
    const q = s => t.querySelector(s);
    q("img").src = a.bild; q("img").alt = a.bildtext || a.titel;
    q("small").textContent = a.kicker; q("h2").textContent = a.titel; q("p").textContent = a.text;
    q("a").textContent = a.knopf || "Anrufen: 02208 9337181";
    $("trailer").append(t);
  }

  /* Produktfilme laufen nur, solange sie zu sehen sind */
  const vs = document.querySelectorAll("video.autovideo");
  if (vs.length) {
    if (ruhig) vs.forEach(v => v.controls = true);
    else {
      const io = new IntersectionObserver(l => l.forEach(e => e.isIntersecting ? e.target.play().catch(() => {}) : e.target.pause()), { threshold: .25 });
      vs.forEach(v => io.observe(v));
    }
  }
}
