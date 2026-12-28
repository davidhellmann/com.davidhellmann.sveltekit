import { projekte, reihenfolge } from "./projects.js";
import { farbenAusrechnen } from "./farben.js";
import { icons } from "./icons.js";
import { satzEinpassen, szeneStarten } from "./szene.js";

const parameter = new URLSearchParams(location.search);
const slug = reihenfolge.includes(parameter.get("projekt")) ? parameter.get("projekt") : reihenfolge[0];
const projekt = projekte[slug];
const farben = farbenAusrechnen(projekt);
const wurzel = document.documentElement;
const schmal = matchMedia("(max-width: 767px)");
const ruhig = matchMedia("(prefers-reduced-motion: reduce)");

for (const name of ["haupt", "akzent", "rahmen", "schrift", "navigation"]) {
  wurzel.style.setProperty(`--${name}`, farben[name]);
}
document.title = `${projekt.titel}. David Hellmann`;

/* Bilder: Die Art ergibt sich aus den Maßen. */

const liste = (await (await fetch("../shared/images.json")).json())[slug];
const bilder = new Map(
  liste.map(({ nr, width, height }) => {
    const datei = `${String(nr).padStart(2, "0")}.webp`;
    const verhaeltnis = height / width;
    const art = width <= 500 && verhaeltnis > 1.2 ? "handy" : verhaeltnis > 1.2 ? "seite" : "ausschnitt";
    return [
      nr,
      {
        nr,
        art,
        breite: width,
        hoehe: height,
        verhaeltnis,
        gross: `../shared/img/${slug}/full/${datei}`,
        klein: `../shared/img/${slug}/small/${datei}`
      }
    ];
  })
);
const alle = [...bilder.values()];
const erste = (art) => alle.find((bild) => bild.art === art);

/* Bausteine */

const sicher = (text) => text.replace(/[&<>"]/g, (z) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[z]);
const mitLinks = (text) => sicher(text).replace(/\[([^\]]+)\]\(([^)]+)\)/g, '<a href="$2">$1</a>');
const beschreibung = (bild) =>
  ({ handy: "Handy-Ansicht", seite: "ganze Seite", ausschnitt: "Ausschnitt" })[bild.art] + ` der Website ${projekt.titel}`;
// Die Adresse kommt erst dazu, wenn das Bild gebraucht wird, siehe `laden`.
const bildHtml = (nr) => {
  const bild = bilder.get(nr);
  return `<img data-nr="${nr}" width="${bild.breite}" height="${bild.hoehe}" alt="${sicher(beschreibung(bild))}" decoding="async">`;
};

const vorlagen = {
  satz: ({ satz }) => `<p>${sicher(satz)}</p>`,
  text: ({ titel, absaetze }) =>
    `<h2>${sicher(titel)}</h2><div class="absaetze">${absaetze.map((absatz) => `<p>${mitLinks(absatz)}</p>`).join("")}</div>`,
  vergleich: ({ bilder: paar }) =>
    paar
      .map(({ nr, text }) => `<figure class="haelfte">${bildHtml(nr)}<figcaption>${sicher(text)}</figcaption></figure>`)
      .join(""),
  durchlauf: ({ bilder: seiten }) => seiten.map((nr) => `<div class="ganze-seite">${bildHtml(nr)}</div>`).join(""),
  handys: ({ bilder: reihe }) =>
    `<div class="reihe">${reihe.map((nr) => `<div class="handy">${bildHtml(nr)}</div>`).join("")}</div>`
};

/* Boden: Satz und Handy-Reihe auf Akzent, alles andere auf Haupt. Der Durchlauf wechselt von Haupt zu Akzent. */

const aufAkzent = (block) => block.art === "satz" || block.art === "handys";
let bodenVorher = "haupt";
let richtung = "auf";
function kantenklasse(boden, danach = boden) {
  const wechselt = boden !== bodenVorher;
  if (wechselt) richtung = richtung === "ab" ? "auf" : "ab";
  bodenVorher = danach;
  return `boden-${boden}${wechselt ? ` kante-${richtung}` : ""}`;
}

function abschnitt(block) {
  const boden = aufAkzent(block) ? "akzent" : "haupt";
  const klasse = kantenklasse(boden, block.art === "durchlauf" ? "akzent" : boden);
  const zweiter = block.art === "durchlauf" ? '<div class="zweiter-boden"></div>' : "";
  return `<section class="abschnitt ${block.art} ${klasse}">${zweiter}<div class="tafel">${vorlagen[block.art](block)}</div></section>`;
}

/* Text am Schluss steht nach der Bühne, alles davor läuft durch den Rahmen. */

const letzter = projekt.bloecke.findLastIndex((block) => block.art !== "text");
const aufDerBuehne = projekt.bloecke.slice(0, letzter + 1);
const danach = projekt.bloecke.slice(letzter + 1);

/* Alle Bilder: jedes Bild kommt in die kürzeste Spalte. Einmal für breite, einmal für schmale Fenster. */

function anordnen(spalten, breite, luecke, hoechstens) {
  const spaltenbreite = (breite - luecke * (spalten - 1)) / spalten;
  const stand = Array(spalten).fill(0);
  const plaetze = alle.map((bild) => {
    const spalte = stand.indexOf(Math.min(...stand));
    const hoehe = spaltenbreite * Math.min(bild.verhaeltnis, hoechstens);
    const platz = { x: spalte * (spaltenbreite + luecke), y: stand[spalte], hoehe };
    stand[spalte] += hoehe + luecke;
    return platz;
  });
  const gesamt = Math.max(...stand) - luecke;
  const prozent = (wert, von) => `${((wert / von) * 100).toFixed(3)}%`;
  return {
    form: `${breite} / ${gesamt.toFixed(1)}`,
    plaetze: plaetze.map(({ x, y, hoehe }) => [
      prozent(x, breite),
      prozent(y, gesamt),
      prozent(spaltenbreite, breite),
      prozent(hoehe, gesamt)
    ])
  };
}

function galerie() {
  const spalten = Math.min(alle.length, 8);
  const breit = anordnen(spalten, 1203, alle.length > 8 ? 14 : 24, 2.1);
  const klein = anordnen(Math.min(alle.length, 4), 350, 8, 2.1);
  const eintraege = alle.map((bild, i) => {
    const [x, y, w, h] = breit.plaetze[i];
    const [mx, my, mw, mh] = klein.plaetze[i];
    return `<li style="--x:${x};--y:${y};--w:${w};--h:${h};--mx:${mx};--my:${my};--mw:${mw};--mh:${mh}">
      <button type="button" data-ansicht="${i}" aria-label="Bild ${bild.nr} groß ansehen, ${sicher(beschreibung(bild))}">
        <img src="${bild.klein}" srcset="${bild.klein} ${Math.min(480, bild.breite)}w, ${bild.gross} ${bild.breite}w" sizes="(max-width: 767px) 25vw, ${Math.ceil(1203 / spalten)}px"
          width="${bild.breite}" height="${bild.hoehe}" alt="" loading="lazy" decoding="async">
      </button></li>`;
  });
  return `<div class="galerie-breite"><h2 class="kopf">Alle ${alle.length} Bilder</h2>
    <ul class="bilder" style="--form:${breit.form};--m-form:${klein.form}">${eintraege.join("")}</ul></div>`;
}

/* Seite */

const start = "https://davidhellmann.com";
const menue = ["home", "work", "blog", "photos", "about"];
const profile = [
  ["GitHub", "https://github.com/davidhellmann/"],
  ["Instagram", "https://instagram.com/davidhellmann/"],
  ["Twitter", "https://twitter.com/davidhellmann/"],
  ["LinkedIn", "https://www.linkedin.com/in/davidhellmann/"],
  ["RSS", `${start}/rss.xml`]
];
const stelle = reihenfolge.indexOf(slug);
const nachbar = (abstand, art, text, icon) => {
  const ziel = reihenfolge[stelle + abstand];
  if (!ziel) return "";
  const beschriftung = `<span><small>${text}</small><b>${sicher(projekte[ziel].titel)}</b></span>`;
  const pfeil = `<i>${icon}</i>`;
  return `<a class="${art}" rel="${abstand < 0 ? "prev" : "next"}" href="?projekt=${ziel}">${abstand < 0 ? pfeil + beschriftung : beschriftung + pfeil}</a>`;
};

const buehnenteil = aufDerBuehne.map(abschnitt).join("");
const nachspann = danach.map(abschnitt).join("");
const galerieKlasse = kantenklasse("haupt");
const endeKlasse = kantenklasse("ende");

document.body.insertAdjacentHTML(
  "beforeend",
  `<header>
    <a class="logo" href="${start}/" aria-label="David Hellmann, Startseite"><img src="../shared/img/me-hi.png" width="64" height="64" alt=""></a>
    <nav class="nav" aria-label="Hauptmenü"><ul>${menue
      .map(
        (name) =>
          `<li><a href="${start}/${name === "home" ? "" : name}"${name === "work" ? ' aria-current="true"' : ""}>${icons[name]}${name}.</a></li>`
      )
      .join("")}</ul></nav>
  </header>
  <main>
    <section class="einstieg">
      <h1></h1>
      <div class="angaben">
        <ul>${[projekt.jahr, projekt.von, projekt.bereiche]
          .filter(Boolean)
          .map((angabe) => `<li>${sicher(angabe)}</li>`)
          .join(
            ""
          )}<li><a href="${projekt.link}">${new URL(projekt.link).hostname}${icons.rechts}</a></li></ul>
        <p>${mitLinks(projekt.text)}</p>
      </div>
    </section>
    <div class="szene"><div class="buehne"><div class="fenster">${buehnenteil}</div></div></div>
    ${nachspann}
    <section class="abschnitt galerie ${galerieKlasse}">${galerie()}</section>
  </main>
  <footer class="abschnitt ende ${endeKlasse}">
    <nav class="blaettern" aria-label="Weitere Projekte">${nachbar(-1, "zurueck", "Previous", icons.links)}${nachbar(1, "weiter", "Next", icons.rechts)}</nav>
    <div class="fuss"><ul>${profile
      .map(([name, ziel]) => `<li><a href="${ziel}">${icons[name.toLowerCase()]}${name}</a></li>`)
      .join("")}</ul><p class="wort" aria-hidden="true">LÄUFT</p></div>
  </footer>
  <dialog class="ansicht" aria-label="Großansicht">
    <div class="leiste"><p aria-live="polite"></p>
      <button type="button" data-schritt="-1" aria-label="Vorheriges Bild">${icons.links}</button>
      <button type="button" data-schritt="1" aria-label="Nächstes Bild">${icons.rechts}</button>
      <button type="button" data-zu aria-label="Schließen">${icons.zu}</button></div>
    <div class="rolle" tabindex="0" role="group" aria-label="Bild, senkrecht scrollbar" autofocus><img alt=""></div>
  </dialog>`
);

const $ = (auswahl) => document.querySelector(auswahl);

/* Titel: so groß wie möglich. Wird er in einer Zeile zu klein, bricht er in zwei möglichst gleich lange. */

await Promise.all([
  document.fonts.load("900 100px Geomanist"),
  document.fonts.load("800 60px Bitter"),
  document.fonts.load("400 22px Bitter"),
  document.fonts.load("600 16px 'JetBrains Mono'")
]).catch(() => {});

const stift = document.createElement("canvas").getContext("2d");
stift.font = "900 100px Geomanist";
const laenge = (text) => stift.measureText(text).width * 0.97;

function titelSetzen() {
  const breite = wurzel.clientWidth;
  const platz = Math.min(breite - (schmal.matches ? 36 : 96), 1240);
  const woerter = projekt.titel.split(" ");
  let zeilen = [projekt.titel];
  if (woerter.length > 1 && (platz / laenge(projekt.titel)) * 100 < breite * 0.1) {
    const teilungen = woerter
      .slice(1)
      .map((_, i) => [woerter.slice(0, i + 1).join(" "), woerter.slice(i + 1).join(" ")]);
    const breiteste = (teile) => Math.max(...teile.map(laenge));
    zeilen = teilungen.reduce((a, b) => (breiteste(b) < breiteste(a) ? b : a));
  }
  const nachBreite = (platz / Math.max(...zeilen.map(laenge))) * 100;
  const nachHoehe = (innerHeight * 0.34) / zeilen.length / 0.94;
  const h1 = $(".einstieg h1");
  h1.style.fontSize = `${Math.min(nachBreite, nachHoehe, breite * 0.19).toFixed(1)}px`;
  h1.innerHTML = zeilen.map((zeile) => `<span>${sicher(zeile)}</span>`).join(" ");
}

/* Kante: eine Form für alle Farbwechsel */

function kanteSetzen() {
  const breite = wurzel.clientWidth;
  const zeichnen = {
    gerade: () => ["0px", "none", "none"],
    schraeg: () => [
      `${Math.min(breite * 0.0764, 150).toFixed(1)}px`,
      "polygon(0 0, 100% var(--kante), 100% 100%, 0 100%)",
      "polygon(0 var(--kante), 100% 0, 100% 100%, 0 100%)"
    ],
    zacken: () => {
      const hoehe = schmal.matches ? 14 : 24;
      const anzahl = Math.round(breite / (hoehe * 1.67));
      const punkte = Array.from(
        { length: anzahl * 2 + 1 },
        (_, i) => `${((i / anzahl) * 50).toFixed(3)}% ${i % 2 ? 0 : hoehe}px`
      );
      const form = `polygon(${punkte.join(",")}, 100% 100%, 0 100%)`;
      return [`${hoehe}px`, form, form];
    }
  };
  const [hoehe, ab, auf] = (zeichnen[projekt.kante] ?? zeichnen.gerade)();
  wurzel.style.setProperty("--kante", hoehe);
  wurzel.style.setProperty("--kante-ab", ab);
  wurzel.style.setProperty("--kante-auf", auf);
}

/* Großansicht */

const ansicht = $(".ansicht");
const rolle = $(".rolle");
let offen = 0;
function zeigen(index) {
  offen = (index + alle.length) % alle.length;
  const bild = alle[offen];
  const neu = new Image(bild.breite, bild.hoehe);
  neu.alt = beschreibung(bild);
  neu.src = bild.gross;
  rolle.style.setProperty("--natur", `${bild.breite}px`);
  rolle.replaceChildren(neu);
  rolle.scrollTop = 0;
  $(".leiste p").textContent = `${offen + 1} von ${alle.length}`;
}
$(".bilder").addEventListener("click", (ereignis) => {
  const knopf = ereignis.target.closest("[data-ansicht]");
  if (!knopf) return;
  zeigen(Number(knopf.dataset.ansicht));
  ansicht.showModal();
});
ansicht.addEventListener("click", (ereignis) => {
  const knopf = ereignis.target.closest("button");
  if (knopf?.dataset.schritt) zeigen(offen + Number(knopf.dataset.schritt));
  else if (knopf || ereignis.target === ansicht) ansicht.close();
});
ansicht.addEventListener("keydown", (ereignis) => {
  const schritt = { ArrowLeft: -1, ArrowRight: 1 }[ereignis.key];
  if (!schritt) return;
  ereignis.preventDefault();
  zeigen(offen + schritt);
});

/* Ruhige oder bewegte Fassung. `?bewegung=aus` schaltet die Bewegung zum Prüfen ab. */

const laden = (img) => {
  if (img.src) return;
  const bild = bilder.get(Number(img.dataset.nr));
  img.style.background = `url("${bild.klein}") 0 0 / 100% 100%`;
  img.src = bild.gross;
};

const beobachter = new IntersectionObserver(
  (eintraege) =>
    eintraege.forEach(({ isIntersecting, target }) => {
      if (!isIntersecting) return;
      laden(target);
      beobachter.unobserve(target);
    }),
  { rootMargin: "100% 0%" }
);

// Einstieg: erste ganze Seite, schmal das erste Handy-Bild.
// Beginnt danach ein Durchlauf mit derselben Seite, geht er einfach weiter und braucht kein eigenes Bild.
function einstiegSetzen() {
  const bild = (schmal.matches && erste("handy")) || erste("seite") || alle[0];
  $(".einstiegsbild")?.remove();
  const [block] = aufDerBuehne;
  if (block?.art !== "durchlauf" || block.bilder[0] !== bild.nr) {
    $(".fenster").insertAdjacentHTML(
      "afterbegin",
      `<section class="abschnitt einstiegsbild boden-haupt"><div class="ganze-seite">${bildHtml(bild.nr)}</div></section>`
    );
  }
  return bild;
}

let szene = null;
const darfBewegen = () =>
  Boolean(window.gsap && window.ScrollTrigger) &&
  !ruhig.matches &&
  parameter.get("bewegung") !== "aus" &&
  innerHeight >= 480;

// Stelle im Inhalt statt in Pixeln: Abschnitt und Anteil darin. Sie übersteht jede neue Fenstergröße,
// auch den Wechsel zwischen ruhiger und bewegter Fassung beim Drehen des Handys.
function grenzen() {
  const teile = [...document.querySelectorAll(".fenster > .abschnitt:not(.einstiegsbild)")];
  const oben = (el) => el.getBoundingClientRect().top + scrollY;
  const stationen = szene?.stationen();
  const anfaenge = teile.map((teil) => (stationen ? stationen.find(({ el }) => teil.contains(el)).von : oben(teil)));
  const danach = [...document.querySelectorAll(".szene ~ .abschnitt, .ende")].map(oben);
  return [0, ...anfaenge, ...danach, wurzel.scrollHeight];
}
function stelleLesen() {
  const g = grenzen();
  const index = Math.max(0, g.slice(0, -1).findLastIndex((y) => scrollY >= y));
  return { index, t: (scrollY - g[index]) / (g[index + 1] - g[index] || 1) };
}
function stelleSetzen({ index, t }) {
  const g = grenzen();
  scrollTo(0, g[index] + (g[index + 1] - g[index]) * t);
  szene?.zeichnen();
}

let gemerkteStelle = null;
function aufbauen() {
  szene?.beenden();
  szene = null;
  kanteSetzen();
  titelSetzen();
  beobachter.disconnect();
  const einstieg = einstiegSetzen();
  if (darfBewegen()) {
    szene = szeneStarten({ bloecke: aufDerBuehne, bilder, alle, einstieg, farben, laden, schmal: schmal.matches });
    window.buehne = szene; // nur zum Prüfen in der Konsole
  } else {
    document.querySelectorAll(".satz p").forEach((satz) => satzEinpassen(satz));
    document.querySelectorAll(".fenster img[data-nr]").forEach((img) => beobachter.observe(img));
  }
  if (gemerkteStelle) stelleSetzen(gemerkteStelle);
}
aufbauen();

let breiteVorher = innerWidth;
let hoeheVorher = innerHeight;
let warten;
let ruhe;
// Schon im Ruhezustand merken: Beim `resize` hat der Browser das Layout bereits umgebrochen.
addEventListener(
  "scroll",
  () => {
    clearTimeout(ruhe);
    ruhe = setTimeout(() => {
      if (innerWidth === breiteVorher && innerHeight === hoeheVorher) gemerkteStelle = stelleLesen();
    }, 100);
  },
  { passive: true }
);
addEventListener("resize", () => {
  // Die ein- und ausfahrende Adresszeile auf dem Handy ist keine neue Größe.
  const nurAdresszeile = innerWidth === breiteVorher && schmal.matches && Math.abs(innerHeight - hoeheVorher) < 130;
  if (nurAdresszeile) return;
  clearTimeout(warten);
  warten = setTimeout(() => {
    breiteVorher = innerWidth;
    hoeheVorher = innerHeight;
    aufbauen();
  }, 120);
});
ruhig.addEventListener("change", aufbauen);

/* Neu laden mitten auf der Seite: Die Höhe steht erst jetzt fest, deshalb selbst merken und zurückspringen. */

history.scrollRestoration = "manual";
const schluessel = `buehne:${slug}`;
const art = performance.getEntriesByType("navigation")[0]?.type;
try {
  const gemerkt = Number(sessionStorage.getItem(schluessel));
  if (gemerkt && (art === "reload" || art === "back_forward")) scrollTo(0, gemerkt);
  addEventListener("pagehide", () => sessionStorage.setItem(schluessel, String(scrollY)));
} catch {
  // Ohne Speicher beginnt die Seite oben.
}
