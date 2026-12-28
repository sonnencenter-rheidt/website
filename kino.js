/* Gemeinsame Funktionen aller Seiten im Kino-Stil. Zeiten, Sondertage und Aktionen kommen aus daten.js. */
{
  const $ = i => document.getElementById(i), S = window.STUDIO || {};
  const test = /^(localhost|127\.0\.0\.1)$/.test(location.hostname) && new URLSearchParams(location.search).get("testdatum");
  const d = test ? new Date(test + "T12:00:00") : new Date();
  const iso = d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
  const ruhig = matchMedia("(prefers-reduced-motion:reduce)").matches;

  /* Menü am Handy */
  const menue = $("menueknopf"), nav = $("menue");
  const schalten = auf => {
    nav.classList.toggle("offen", auf);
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
