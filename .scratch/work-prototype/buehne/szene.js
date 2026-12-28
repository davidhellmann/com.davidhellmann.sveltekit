// Die Bühne. Ein einziger langer Streifen läuft hinter einem feststehenden Rahmen durch:
// gedimmt dahinter, hell im Rahmen. Jeder Zustand ergibt sich allein aus der Scrollposition.

// Tempo, in Fensterhöhen des Rahmens
const TEMPO = {
  seite: 0.82, // Strecke je ganzer Seite, wächst nur logarithmisch mit ihrer Länge
  wechsel: 0.46, // Anteil des Weges zwischen zwei Inhalten, der gescrollt werden muss
  satz: 0.36,
  text: 0.3,
  schmaler: 0.4,
  handy: 0.27
};
// Eine gedimmte Seite behält nur so viele Bildpunkte je CSS-Pixel. Kleine Schrift löst sich auf, Flächen bleiben.
const FEINHEIT = 0.13;

const klemmen = (wert, von = 0, bis = 1) => Math.min(bis, Math.max(von, wert));
const mischen = (a, b, t) => a + (b - a) * t;
const weich = (t) => t * t * (3 - 2 * t);
const px = (wert) => `${wert.toFixed(2)}px`;
const element = (klasse, eltern, marke = "div") => {
  const neu = document.createElement(marke);
  neu.className = klasse;
  eltern?.append(neu);
  return neu;
};

export function satzEinpassen(satz, hoechstens = Infinity) {
  satz.style.fontSize = "";
  let groesse = parseFloat(getComputedStyle(satz).fontSize);
  while (groesse > 20 && (satz.scrollWidth > satz.clientWidth || satz.offsetHeight > hoechstens)) {
    satz.style.fontSize = `${--groesse}px`;
  }
}

// Monotone kubische Kurve durch Punkte [scroll, weg]: läuft weich an und aus, schießt nie über.
function kurve(punkte) {
  const n = punkte.length - 1;
  const steigung = [];
  for (let i = 0; i < n; i++) steigung.push((punkte[i + 1][1] - punkte[i][1]) / (punkte[i + 1][0] - punkte[i][0]));
  const tangente = [steigung[0]];
  for (let i = 1; i < n; i++) {
    const [a, b] = [steigung[i - 1], steigung[i]];
    tangente.push(a * b <= 0 ? 0 : (2 * a * b) / (a + b));
  }
  tangente.push(steigung[n - 1]);
  return (x) => {
    if (x <= punkte[0][0]) return punkte[0][1];
    if (x >= punkte[n][0]) return punkte[n][1];
    let i = 0;
    while (x > punkte[i + 1][0]) i++;
    const h = punkte[i + 1][0] - punkte[i][0];
    const t = (x - punkte[i][0]) / h;
    const [t2, t3] = [t * t, t * t * t];
    return (
      (2 * t3 - 3 * t2 + 1) * punkte[i][1] +
      (t3 - 2 * t2 + t) * h * tangente[i] +
      (-2 * t3 + 3 * t2) * punkte[i + 1][1] +
      (t3 - t2) * h * tangente[i + 1]
    );
  };
}

export function szeneStarten({ bloecke, bilder, alle, einstieg, farben, laden, schmal }) {
  const wurzel = document.documentElement;
  const szene = document.querySelector(".szene");
  const buehne = szene.querySelector(".buehne");
  const fenster = szene.querySelector(".fenster");
  const nav = document.querySelector(".nav").getBoundingClientRect();
  const logo = document.querySelector(".logo");
  const abbruch = new AbortController();
  wurzel.classList.add("bewegt");

  /* Maße des Rahmens. Er passt immer zwischen Navigation und Fensterrand. */

  const vb = wurzel.clientWidth;
  const vh = wurzel.clientHeight;
  const rand = schmal ? 10 : 14;
  const kante = parseFloat(wurzel.style.getPropertyValue("--kante")) || 0;
  const freiOben = schmal ? logo.offsetTop + logo.offsetHeight + 14 : nav.bottom + (vh < 800 ? 22 : 30);
  const freiUnten = schmal ? nav.top - 16 : vh - klemmen(vh * 0.0711, 28, 64);
  const platz = freiUnten - freiOben - 2 * rand;
  const breite = Math.round(Math.min(1200, vb - 2 * (schmal ? 20 : Math.max(24, vb * 0.05)) - 2 * rand, platz * 1.6));
  const hoehe = Math.round(Math.min(platz, breite * (schmal ? 1.42 : 0.8)));
  const oben = Math.round(freiOben + rand + (platz - hoehe) / 2);
  const links = (vb - breite) / 2;
  const handyBreite = Math.min(breite * 0.8, Math.round((hoehe * 375) / 667));
  const abstand = schmal ? 24 : 34;
  const luecke = Math.max(kante + 24, schmal ? 64 : 110);

  const einstiegHandy = einstieg.art === "handy";
  const setzen = {
    "--b-oben": px(oben),
    "--b-unten": px(oben + hoehe),
    "--b-links": px(links),
    "--b-breite": px(breite),
    "--b-hoehe": px(hoehe),
    "--b-handy": px(handyBreite),
    "--b-abstand": px(abstand),
    // Die Bühne rückt so weit unter den Einstieg, dass der Rahmen gleich nach dem Text beginnt.
    "--b-hoch": px(-(oben - rand - (schmal ? 8 : 24)))
  };
  for (const name in setzen) szene.style.setProperty(name, setzen[name]);

  // Ein Satz wird so weit verkleinert, bis er ganz ins Fenster passt.
  for (const satz of fenster.querySelectorAll(".satz p")) satzEinpassen(satz, hoehe - (schmal ? 48 : 80));

  /* Ebenen: Böden, Wand des Einstiegs, gedimmter Streifen, Rahmen, Fenster mit eigenen Böden und hellem Streifen */

  const hinten = element("ebene", null);
  const wand = element("ebene", null);
  const gedimmt = element("ebene gedimmt", null);
  const rahmen = element("rahmenflaeche", null);
  const bodenImFenster = element("ebene", null);
  const zugabe = [hinten, wand, gedimmt, rahmen, bodenImFenster];
  zugabe.forEach((teil) => teil.setAttribute("aria-hidden", "true"));
  fenster.before(hinten, wand, gedimmt, rahmen);
  fenster.prepend(bodenImFenster);

  /* Der Einstieg ist die erste Seite im Streifen. */

  const abschnitte = [...fenster.querySelectorAll(".abschnitt")];
  const erster = abschnitte[0].classList.contains("einstiegsbild") ? abschnitte.shift() : null;

  /* Streifen aufbauen: jedes Stück kennt seinen Platz `y`, seine Höhe und seine Scrollstrecke. */

  const stuecke = [];
  const punkte = [[0, 0]];
  const formate = [];
  const boeden = [];
  let scroll = 0;
  let weg = 0;
  let farbe = "haupt";
  let richtung = "auf";

  const seitenstrecke = (rest) => TEMPO.seite * hoehe * Math.log1p(rest / hoehe);
  const punkt = () => punkte.push([scroll, weg]);
  const boden = (y, neu) => {
    if (neu === farbe) return;
    richtung = richtung === "ab" ? "auf" : "ab";
    farbe = neu;
    boeden.push({ y, farbe, richtung });
  };
  const halten = (strecke) => {
    const von = scroll;
    scroll += strecke;
    punkt();
    return [von, scroll];
  };
  // Rückt den Streifen so weit, dass `y` an der Oberkante des Fensters steht.
  const ruecken = (y) => {
    const strecke = y - weg;
    weg = y;
    scroll += strecke * TEMPO.wechsel;
    punkt();
  };
  const durchziehen = (y, laenge) => {
    const rest = Math.max(0, laenge - hoehe);
    const von = scroll;
    if (rest > 1) {
      weg = y + rest;
      scroll += seitenstrecke(rest);
      punkt();
    }
    return [von, scroll];
  };
  const stueck = (angaben) => {
    const neu = { gedimmt: null, imgs: [...angaben.el.querySelectorAll("img")], ...angaben };
    stuecke.push(neu);
    return neu;
  };

  const kopie = (nr, eltern, w, h) => {
    const flaeche = element("", eltern, "canvas");
    flaeche.style.width = px(w);
    flaeche.style.height = px(h);
    flaeche.dataset.nr = nr;
    return flaeche;
  };
  const kopieLaden = (flaeche) => {
    if (flaeche.dataset.da) return;
    flaeche.dataset.da = "1";
    const bild = new Image();
    bild.onload = () => {
      flaeche.width = Math.max(1, Math.round(parseFloat(flaeche.style.width) * FEINHEIT));
      flaeche.height = Math.max(1, Math.round(parseFloat(flaeche.style.height) * FEINHEIT));
      const stift = flaeche.getContext("2d");
      stift.imageSmoothingQuality = "high";
      stift.drawImage(bild, 0, 0, flaeche.width, flaeche.height);
    };
    bild.src = bilder.get(Number(flaeche.dataset.nr)).klein;
  };

  const ganzeSeite = (nr, el, y) => {
    const bild = bilder.get(nr);
    const b = bild.art === "handy" ? handyBreite : breite;
    const h = bild.art === "handy" ? hoehe : b * bild.verhaeltnis;
    const hinter = element("", gedimmt);
    kopie(nr, hinter, b, h);
    hinter.style.left = px((vb - b) / 2);
    hinter.style.top = px(oben);
    el.style.width = px(b);
    el.style.left = px((vb - b) / 2);
    return stueck({ art: "seite", el, y, h, gedimmt: hinter });
  };

  if (erster) {
    const s = ganzeSeite(einstieg.nr, erster, 0);
    s.strecke = durchziehen(0, s.h);
  }
  if (einstiegHandy) formate.push({ von: 0, bis: 0, breite: handyBreite });

  bloecke.forEach((block, i) => {
    const el = abschnitte[i];
    const vorher = stuecke.at(-1);
    let y = vorher ? vorher.y + vorher.h + luecke : 0;
    // Nach einem kurzen Einstieg beginnt der nächste Inhalt erst unterhalb des Bildschirms.
    if (i === 0 && vorher) y = Math.max(y, vh - oben + luecke);
    const beginn = scroll;
    const letzteBreite = formate.at(-1)?.breite ?? breite;

    if (block.art === "satz") {
      boden(y - luecke, "akzent");
      ruecken(y);
      stueck({ art: "satz", el, y, h: hoehe }).strecke = halten(TEMPO.satz * hoehe);
    }

    if (block.art === "text") {
      boden(y - luecke, "haupt");
      ruecken(y);
      const s = stueck({ art: "text", el, y, h: el.offsetHeight });
      const rest = s.h - hoehe;
      const von = scroll;
      // Text läuft genau so schnell, wie gescrollt wird.
      if (rest > 1) {
        halten(60);
        weg = y + rest;
        scroll += rest;
        punkt();
        halten(60);
      } else halten(TEMPO.text * hoehe);
      s.strecke = [von, scroll];
    }

    if (block.art === "vergleich") {
      boden(y - luecke, "haupt");
      ruecken(y);
      const s = stueck({ art: "vergleich", el, y, h: hoehe });
      const haelften = [...el.querySelectorAll(".haelfte")];
      const wegJe = haelften.map(({ offsetWidth, offsetHeight }, n) => {
        return bilder.get(block.bilder[n].nr).verhaeltnis * offsetWidth - offsetHeight;
      });
      s.schwenk = Math.max(0, Math.min(...wegJe));
      s.hinten = haelften.map((haelfte, n) => {
        const { offsetWidth: w, offsetHeight: h, offsetLeft: x, offsetTop: t } = haelfte;
        // Nebeneinander läuft jede Seite oben und unten weiter. Übereinander hat jede nur ihre Außenseite.
        const maske = element("doppel", null);
        const uebereinander = schmal;
        const start = uebereinander && n === 1 ? t : -oben;
        const ende = uebereinander && n === 0 ? t + h : vh * 1.2;
        maske.style.cssText = `left:${links + x}px;top:${oben + start}px;width:${w}px;height:${ende - start}px;overflow:clip`;
        const flaeche = kopie(block.bilder[n].nr, maske, w, bilder.get(block.bilder[n].nr).verhaeltnis * w);
        flaeche.style.position = "absolute";
        flaeche.style.top = px(t - start);
        return { maske, flaeche };
      });
      s.gedimmt = element("ebene", gedimmt);
      s.gedimmt.append(...s.hinten.map(({ maske }) => maske));
      s.strecke = halten(Math.max(TEMPO.satz * hoehe, seitenstrecke(s.schwenk) * 0.85));
    }

    if (block.art === "durchlauf") {
      boden(y - luecke, "haupt");
      const seiten = [...el.querySelectorAll(".ganze-seite")];
      // Die Seiten laufen einzeln, damit nur die sichtbaren gezeichnet werden.
      let naechstes = y;
      block.bilder.forEach((nr, n) => {
        if (naechstes > weg) ruecken(naechstes);
        const s = ganzeSeite(nr, seiten[n], naechstes);
        seiten[n].style.cssText += ";position:absolute;top:0;left:0;transform-origin:50% 0;will-change:transform";
        s.strecke = durchziehen(naechstes, s.h);
        // Mitten in der letzten Seite wechselt der Boden die Farbe.
        if (n === block.bilder.length - 1) boden(naechstes + Math.max(s.h * 0.45, hoehe * 0.5), "akzent");
        naechstes += s.h + (schmal ? 24 : 40);
      });
    }

    if (block.art === "handys") {
      boden(y - luecke, "akzent");
      ruecken(y);
      const s = stueck({ art: "handys", el, y, h: hoehe });
      const schritt = handyBreite + abstand;
      s.anzahl = block.bilder.length;
      s.reihe = el.querySelector(".reihe");
      s.gedimmt = element("", gedimmt);
      s.gedimmt.style.top = px(oben);
      s.gedimmt.style.left = px(links);
      s.reiheHinten = element("reihe-gedimmt", s.gedimmt);
      s.reiheHinten.style.cssText = `display:flex;gap:${abstand}px;will-change:transform`;
      block.bilder.forEach((nr) => {
        kopie(nr, s.reiheHinten, handyBreite, hoehe).style.flex = "none";
      });
      // Im breiten Rahmen stehen so viele Handys, wie hineinpassen. Der schmale geht von dort bis zum letzten.
      s.beginn = Math.min(Math.floor((breite + abstand) / schritt / 2), s.anzahl - 1);
      s.lage = (n) => (breite - handyBreite) / 2 - n * schritt;
      const schmaler = halten(TEMPO.schmaler * hoehe);
      formate.push({ von: schmaler[0], bis: schmaler[1], breite: handyBreite });
      s.lauf = halten(TEMPO.handy * hoehe * (s.anzahl - 1 - s.beginn) + 0.15 * hoehe);
      s.strecke = [schmaler[0], s.lauf[1]];
    } else if (letzteBreite !== breite) {
      // Nach einem schmalen Inhalt öffnet sich der Rahmen auf dem Weg zum nächsten.
      const ende = stuecke.at(-1).strecke[0];
      formate.push({ von: beginn, bis: mischen(beginn, ende, 0.7), breite });
    }
  });

  const weglaenge = kurve(punkte);
  szene.style.setProperty("--letzter-boden", `var(--${farbe})`);
  szene.style.height = `calc(100lvh + ${Math.ceil(scroll)}px + var(--kante))`;

  for (const teil of boeden) {
    teil.els = [hinten, bodenImFenster].map((ebene) => {
      const el = element("boden", ebene);
      el.style.background = `var(--${teil.farbe})`;
      el.style.clipPath = `var(--kante-${teil.richtung})`;
      return el;
    });
  }

  /* Dimmung: je Stück die vorsichtigere der Farben, über denen es liegt. */

  for (const s of stuecke) {
    if (!s.gedimmt) continue;
    const darueber = ["haupt", ...boeden.filter((b) => b.y <= s.y).map((b) => b.farbe)].slice(-1);
    boeden.filter((b) => b.y > s.y && b.y < s.y + s.h).forEach((b) => darueber.push(b.farbe));
    s.deckkraft = Math.min(...darueber.map((name) => (name === "haupt" ? farben.dimmHaupt : farben.dimmAkzent)));
    s.gedimmt.style.opacity = s.deckkraft;
  }

  /* Wand des Einstiegs: alle übrigen Seiten. Bei wenigen Bildern kommen weitere Ausschnitte derselben Seiten dazu. */

  const spurBreite = schmal ? 150 : Math.round(klemmen(vb * 0.153, 150, 280));
  const spurOrte = schmal
    ? [
        [-spurBreite + 46, 40],
        [vb - 46, 14]
      ]
    : [
        [vb * 0.06 - spurBreite - 20, 60],
        [vb * 0.06, 0],
        [vb * 0.94 - spurBreite, 30],
        [vb * 0.94 + 20, 90]
      ];
  const STUECK = 2.6;
  const ausschnitte = [];
  for (let runde = 0; runde < 6; runde++) {
    for (const bild of alle) {
      if (bild.nr === einstieg.nr && runde === 0) continue;
      if (runde > 0 && bild.verhaeltnis < STUECK * (runde + 0.5)) continue;
      ausschnitte.push({ bild, von: runde * STUECK, h: Math.min(STUECK, bild.verhaeltnis - runde * STUECK) });
    }
  }
  const spuren = spurOrte.map(([x, y]) => {
    const el = element("spur", wand);
    el.style.cssText = `left:${x}px;top:${oben - rand + y}px;width:${spurBreite}px`;
    return { el, gefuellt: 0 };
  });
  const bedarf = vh * 1.25;
  for (let n = 0; n < 60 && spuren.some((spur) => spur.gefuellt < bedarf); n++) {
    const { bild, von, h } = ausschnitte[n % ausschnitte.length];
    const spur = spuren.reduce((a, b) => (b.gefuellt < a.gefuellt ? b : a));
    const zelle = element("", spur.el);
    zelle.style.height = px(h * spurBreite);
    zelle.innerHTML = `<img src="${bild.klein}" width="${bild.breite}" height="${bild.hoehe}" alt="" decoding="async" style="margin-top:${-von * spurBreite}px">`;
    spur.gefuellt += h * spurBreite + 20;
  }

  /* Zeichnen */

  const einstiegsweg = szene.offsetTop;
  const startMass = einstiegHandy ? 1 : schmal ? 0.84 : 0.731;
  const sichtbar = (el, ja) => {
    const wert = ja ? "" : "hidden";
    if (el.style.visibility !== wert) el.style.visibility = wert;
  };
  let letzterRahmen = "";

  function zeichnen(scrollY) {
    const s = scrollY - einstiegsweg;
    const o = weglaenge(s);

    // Der Rahmen wächst, während die Bühne an ihren Platz rückt.
    const ankunft = einstiegsweg > 0 ? klemmen(scrollY / einstiegsweg) : 1;
    const mass = mischen(startMass, 1, weich(ankunft));
    let b = formate[0]?.von === 0 ? formate[0].breite : breite;
    for (const format of formate) {
      if (s >= format.von) b = mischen(b, format.breite, format.bis > format.von ? weich(klemmen((s - format.von) / (format.bis - format.von))) : 1);
    }
    b *= mass;
    const h = hoehe * mass;
    const seite = (vb - b) / 2;
    const form = `${b.toFixed(1)}/${h.toFixed(1)}`;
    if (form !== letzterRahmen) {
      letzterRahmen = form;
      const innen = (r, radius) =>
        `inset(${px(oben - r)} ${px(seite - r)} calc(100% - ${px(oben + h + r)}) ${px(seite - r)} round var(${radius}))`;
      rahmen.style.clipPath = innen(rand, "--radius");
      fenster.style.clipPath = innen(0, "--radius-innen");
    }

    for (const { y, els } of boeden) {
      const lage = oben + y - o;
      for (const el of els) {
        el.style.transform = `translate3d(0,${px(klemmen(lage, -kante - 1, vh * 1.5))},0)`;
        sichtbar(el, lage < vh * 1.3);
      }
    }

    const wandkraft = farben.dimmWand * (1 - weich(klemmen((ankunft - 0.45) / 0.55)));
    wand.style.opacity = wandkraft.toFixed(3);
    sichtbar(wand, wandkraft > 0.002);
    spuren.forEach(({ el }, n) => {
      el.style.transform = `translate3d(0,${px(-scrollY * (0.08 + 0.07 * ((n * 2) % 3)))},0)`;
    });

    for (const teil of stuecke) {
      const y = teil.y - o;
      const nah = y < hoehe + vh && y + teil.h > -vh;
      const da = oben + y < vh * 1.1 && oben + y + teil.h > -20;
      if (nah || (s > teil.strecke[0] - vh * 1.2 && s < teil.strecke[1] + vh)) {
        teil.imgs.forEach(laden);
        teil.gedimmt?.querySelectorAll("canvas").forEach(kopieLaden);
      }
      const bewegung = `translate3d(0,${px(y * mass)},0) scale(${mass.toFixed(4)})`;
      teil.el.style.transform = bewegung;
      if (!teil.gedimmt) continue;
      sichtbar(teil.gedimmt, da);
      if (!da) continue;
      teil.gedimmt.style.transform = bewegung;

      const t = klemmen((s - teil.strecke[0]) / (teil.strecke[1] - teil.strecke[0] || 1));
      if (teil.art === "vergleich") {
        const schwenk = `translate3d(0,${px(-teil.schwenk * mischen(t, weich(t), 0.6))},0)`;
        teil.imgs.forEach((img) => (img.style.transform = schwenk));
        teil.hinten.forEach(({ flaeche }) => (flaeche.style.transform = schwenk));
      }
      if (teil.art === "handys") {
        const schritte = teil.anzahl - 1 - teil.beginn;
        const lauf = klemmen((s - teil.lauf[0]) / (teil.lauf[1] - teil.lauf[0] - 0.15 * hoehe)) * schritte;
        // Jedes Handy bleibt kurz im Rahmen stehen, ohne dass etwas einrastet.
        const n = teil.beginn + Math.floor(lauf) + weich(lauf % 1);
        const x = `translate3d(${px(teil.lage(n))},0,0)`;
        teil.reihe.style.transform = x;
        teil.reiheHinten.style.transform = x;
      }
    }
  }

  gsap.registerPlugin(ScrollTrigger);
  const ausloeser = ScrollTrigger.create({
    start: 0,
    end: "max",
    onUpdate: () => zeichnen(scrollY),
    onRefresh: () => zeichnen(scrollY)
  });
  zeichnen(scrollY);

  // Ein Link mit Tastaturfokus wird an seinen Platz im Rahmen geholt.
  fenster.addEventListener(
    "focusin",
    ({ target }) => {
      if (!target.matches(":focus-visible")) return;
      const teil = stuecke.find(({ el }) => el.contains(target));
      if (!teil) return;
      requestAnimationFrame(() => {
        const inTeil = target.getBoundingClientRect().top - teil.el.getBoundingClientRect().top;
        const ueber = klemmen(inTeil - hoehe / 2, 0, Math.max(0, teil.h - hoehe));
        const [von, bis] = teil.strecke;
        scrollTo(0, einstiegsweg + (teil.h > hoehe ? von + 60 + ueber : (von + bis) / 2));
      });
    },
    { signal: abbruch.signal }
  );

  return {
    // Wo welche Station liegt, in Scrollpixeln.
    stationen: () => stuecke.map((s) => ({ art: s.art, el: s.el, von: einstiegsweg + s.strecke[0], bis: einstiegsweg + s.strecke[1] })),
    zeichnen: () => zeichnen(scrollY),
    beenden() {
      abbruch.abort();
      ausloeser.kill();
      zugabe.forEach((teil) => teil.remove());
      wurzel.classList.remove("bewegt");
      szene.removeAttribute("style");
      fenster.removeAttribute("style");
      fenster
        .querySelectorAll(".abschnitt, .ganze-seite, .reihe")
        .forEach((el) => el.removeAttribute("style"));
      fenster.querySelectorAll("img").forEach((img) => (img.style.transform = ""));
    }
  };
}
