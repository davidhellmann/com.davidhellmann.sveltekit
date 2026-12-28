# Eine durchgehende Bühne

## Idee

Ein flacher Rahmen steht auf der ganzen Seite an derselben Stelle. Alles andere bewegt sich: die Seiten laufen hinter ihm durch, der Boden wechselt die Farbe. Der Rahmen zeigt Bilder, hält aber auch Davids Sätze. Für das Handy schließt er sich nur in der Breite, die Höhe bleibt gleich. Rahmen und Navigation haben dieselbe Farbe.

## Was woher kommt

- **Neon:** der Einstieg. Alle Seiten liegen gedimmt da, eine leuchtet auf und bekommt den Rahmen.
- **Opus:** der stehende Rahmen mit der ganzen Seite dahinter, der Vergleich, die Handy-Reihe, große Sätze, alle Bilder am Ende.
- **Astra:** Farbflächen, Titel in Geomanist und die Kante als Trennung der Farben. Sie läuft beim Durchlauf hinter dem Rahmen vorbei.

## Weggelassen

- Geräte, Schatten und Lichtschein: Das Licht ist jetzt der Unterschied zwischen hell im Rahmen und gedimmt dahinter.
- Schieberegler im Vergleich: Beide Entwürfe stehen nebeneinander, so schneidet nichts durch Schlagzeilen.
- Namenslisten, Filter und Farbpunkte.
- Astras Kante, die genau an die Schräge im Screenshot anschließt: Dafür müsste David pro Bild Punkte setzen.
- „ER BE EL!“ und einige Sätze aus dem RB-Text. Sie fehlen nur im Entwurf.

## Pflege in Craft

**Pro Projekt:** Hauptfarbe, Akzentfarbe, Kante (gerade, schräg, Zacken). Farben wählt David aus den vorhandenen `colors`.

**Pro Abschnitt**, fünf Blöcke: Satz, Text, Vergleich (2 Bilder), Durchlauf (Bilder ganzer Seiten), Handy-Reihe. Kein Block hat eigene Stilfelder.

**Automatisch:**

- Rahmen und Navigation: die übrige Projektfarbe, deren schwächerer Kontrast zu Haupt- und Akzentfarbe am höchsten ist. Unter 3:1 nimmt der Code Weiß oder fast Schwarz.
- Schrift der Navigation: die Projektfarbe mit dem höchsten Kontrast dazu, unter 4,5:1 Weiß oder fast Schwarz.
- Boden: Satz und Handy-Reihe auf Akzent, Durchlauf wechselt von Haupt zu Akzent, alles andere auf Haupt. Auf dem Akzent steht nie kleiner Text.
- Einstieg: erstes Bild einer ganzen Seite, mobil das erste Handy-Bild. Bei wenigen Bildern füllen andere Ausschnitte derselben Seiten die Fläche.
- Ohne Angaben: heutiges Dunkel, lila Navigation, lila Rahmen, Einstieg und alle Bilder.

Der Einstiegstext ist das vorhandene Textfeld. Wer Sätze in Blöcke verteilt, muss es von Hand kürzen.

## Technisch heikel

- **Lange Bilder doppelt:** hell im Rahmen und gedimmt dahinter. Die gedimmte Fassung kleiner ausliefern, nur aktuelle und nächste Seite laden.
- **Feststehen:** Rahmen mit `position: sticky`, GSAP nur für den Fortschritt. `overflow: hidden` an einem Elternelement schaltet sticky ab, für die Kanten `overflow: clip` nehmen.
- **Format ändern:** `clip-path` statt Breite animieren. Der Rand muss als eigene Ebene mitlaufen.
- **Niedrige Fenster:** Der Rahmen ist 678 px hoch und muss unter etwa 850 px Fensterhöhe schrumpfen.
- **Reduzierte Bewegung und ohne JavaScript:** Die Abschnitte stehen wie in den langen Screens untereinander, nichts wird fixiert.
- **Hover bei „Alle Bilder“:** Rahmen als `outline` in der Rahmenfarbe, das Layout bleibt stehen.

## Eigene Überschriften und Beschriftungen

„Alle 37 Bilder“ (ebenso 3 und 5), „Erster Entwurf“, „Zweiter Entwurf“, mobil „Oben der erste, unten der zweite Entwurf“. „Irgendwann machte es klick“ ist aus Davids Satz gebildet. Bei Best Website Gallery sind die Bereiche zu einer Zeile zusammengefasst.

## Offen

- Weiß auf dem Rot von RB Leipzig hat 3,96:1. Das reicht für große Schrift, nicht für kleine.
- Die Handy-Bilder sind nur 375 px breit und wirken auf scharfen Displays weich.
- Die Regel für die Rahmenfarbe ist nur mit diesen drei Projekten geprüft, nicht mit allen 13.
- In der Foundation fehlten flacher Rahmen, Kanten und Projektfarben. Sie liegen hier in `kit.elyx`, `edge-*.svg` und `projects.elyx`.
