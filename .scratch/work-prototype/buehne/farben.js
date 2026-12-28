// Farbregeln: aus Haupt- und Akzentfarbe ergibt sich alles Weitere.
const WEISS = "#ffffff";
const SCHWARZ = "#0c0a09";

// So stark dürfen sich gedimmte Seiten höchstens vom Boden abheben. Gilt für alle Projekte.
// Hinter dem Rahmen stehen sie groß und müssen leise sein, an der Wand des Einstiegs sind sie klein.
const DIMM_GROSS = 1.7;
const DIMM_WAND = 2.1;

const rgb = (hex) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16));
const helligkeit = (farbe) => {
  const [r, g, b] = farbe.map((wert) => {
    const v = wert / 255;
    return v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
const verhaeltnis = (a, b) => {
  const [x, y] = [helligkeit(a), helligkeit(b)];
  return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05);
};
export const kontrast = (a, b) => verhaeltnis(rgb(a), rgb(b));

const beste = (farben, wert) => farben.reduce((a, b) => (wert(b) > wert(a) ? b : a));
const lesbar = (farben, grund, minimum) => {
  const wert = (farbe) => kontrast(farbe, grund);
  const wahl = beste(farben, wert);
  return wert(wahl) >= minimum ? wahl : beste([WEISS, SCHWARZ], wert);
};

// Größte Deckkraft, bei der selbst reines Weiß oder Schwarz unter der Kontrastgrenze bleibt.
function dimmung(boden, grenze) {
  const grund = rgb(boden);
  let unten = 0;
  let oben = 0.6;
  for (let i = 0; i < 20; i++) {
    const mitte = (unten + oben) / 2;
    const zuStark = [0, 255].some((ton) => {
      const gemischt = grund.map((wert) => wert + (ton - wert) * mitte);
      return verhaeltnis(gemischt, grund) > grenze;
    });
    if (zuStark) oben = mitte;
    else unten = mitte;
  }
  return unten;
}

export function farbenAusrechnen({ farben, hauptfarbe: haupt, akzentfarbe: akzent }) {
  const uebrig = farben.filter((farbe) => farbe !== haupt && farbe !== akzent);
  const schwaecher = (farbe) => Math.min(kontrast(farbe, haupt), kontrast(farbe, akzent));
  let rahmen = uebrig.length ? beste(uebrig, schwaecher) : WEISS;
  if (schwaecher(rahmen) < 3) rahmen = beste([WEISS, SCHWARZ], schwaecher);

  return {
    haupt,
    akzent,
    rahmen,
    schrift: lesbar(farben, haupt, 4.5),
    navigation: lesbar(farben, rahmen, 4.5),
    dimmHaupt: dimmung(haupt, DIMM_GROSS),
    dimmAkzent: dimmung(akzent, DIMM_GROSS),
    dimmWand: dimmung(haupt, DIMM_WAND)
  };
}
