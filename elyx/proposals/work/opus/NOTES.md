# Die Bühne

## Idee

Der Laptop ist ein Ausschnitt, kein Rahmen: Er steht still, und die ganze Webseite läuft gedimmt hinter ihm durch. Hell ist nur, was gerade im Display liegt. Handy-Bilder laufen genauso, aber quer, durch das stehende Phone. Das Licht auf der dunklen Bühne kommt vom Screenshot selbst, so bekommt jedes Projekt seine Farbe ohne eigenes Theme.

**Mobile** dreht das um: Das Handy der Besucher ist schon das Gerät. Handy-Bilder stehen dort ohne Rahmen und fast in Originalgröße, nur Desktop-Seiten behalten den Laptop.

hex.tech ließ sich laden, die gesuchte Szene blieb im Hintergrund-Tab aber leer. Der Entwurf stützt sich deshalb nicht auf Details von dort.

## Bausteine

| Baustein  | Zeigt                                             | Braucht                      |
| --------- | ------------------------------------------------- | ---------------------------- |
| Auftritt  | Titel, Eckdaten, Laptop                           | 1 Bild                       |
| Satz      | ein großer Satz, dazu ein Absatz                  | Text                         |
| Vergleich | zwei Entwürfe mit Griff in einem Display          | 2 Bilder                     |
| Durchlauf | Seiten im stehenden Laptop, daneben ihre Namen    | 1 bis 5 Bilder ganzer Seiten |
| Querlauf  | Handy-Bilder durch das Phone                      | ab 3 Handy-Bilder            |
| Detail    | ein Ausschnitt groß, ohne Gerät                   | 1 Bild und Ausschnitt        |
| Rest      | alle Bilder klein, öffnet die vorhandene Lightbox | nichts, entsteht automatisch |

RB Leipzig zeigt auf der Seite 15 der 37 Bilder groß, wenn alle Schritte durchlaufen (5 Seiten, 2 Entwürfe, das Titelbild, 7 von 9 Handy-Bildern). Alle 37 stehen unter „All 37 screens“. Best Website Gallery kommt mit 3 Bildern, ohne Vergleich, Querlauf und Rest aus.

## Pflege im CMS

Ein Matrix-Feld mit den Bausteinen oben. Pro Schritt: Bild, kurzer Name, optional Text. Pro Bild einmal die Art: ganze Seite, Fenster oder Handy. Projekte ohne Bausteine behalten die heutige Bilderliste, der Umstieg geht also Projekt für Projekt.

## Bewegung

- `scroll-sequence.elyx` zeigt sechs Zustände. Jede Seite bekommt etwa eine Fensterhöhe Scrollweg, lange Seiten laufen schneller und nicht länger.
- Die Namen im Durchlauf sind Links zum jeweiligen Schritt. Es gibt kein Scroll-Snapping und kein Kapern des Scrollrads.
- Mit `prefers-reduced-motion` und ohne JavaScript steht nichts fest: Die Seiten liegen hell nebeneinander, der Vergleich zeigt beide Entwürfe, die Handy-Bilder sind eine normale Reihe.

## Technisch heikel

- **Lange Bilder:** Bis 1600 × 8530 px, und jedes liegt zweimal im Bild. Nur den aktuellen und den nächsten Schritt laden, die gedimmte Kopie kleiner ausliefern.
- **Licht:** Kein `filter: blur()` auf großen Bildern beim Scrollen. Besser eine winzige, vorab weichgezeichnete Fassung hochskalieren.
- **Laptop wird Phone:** Breite und Höhe zu animieren löst Layout aus. Mit `clip-path` und `transform` arbeiten, am Umbruch das Bild überblenden.
- **Feststehen:** `position: sticky` für das Gerät, GSAP ScrollTrigger nur für den Fortschritt. Ein `overflow: hidden` an einem Elternelement schaltet sticky ab.
- **Niedrige Fenster:** Unter etwa 800 px Höhe muss der Laptop mitschrumpfen.

## Eigene Überschriften und Beschriftungen

- „Irgendwann machte es klick“ und „Durch alle Unterseiten“: aus Davids Sätzen gebildet
- „Und auf dem Handy“, „Eine Galerie für Websites“: von mir
- „Design v1“, „Design v2“: aus den Dateinamen
- „Startseite“, „Bulli“, „Red Bull Arena“, „Spielerprofil“, „Einzelansicht“, „Menü“, „All 37 screens“, „rbleipzig.com“, „bestwebsite.gallery“: schlichte Benennungen

Davids Text ist gekürzt und verteilt. In „Durch alle Unterseiten“ habe ich den Satz umgestellt („Wir hatten ein Konzept …“).

## Offen

- Der Grund ist einfarbig dunkler als der heutige Verlauf, weil die gedimmten Seiten darin auslaufen.
- Im Vergleich schneidet die Trennlinie zwangsläufig durch die Schlagzeile von v2.
- Der Zwischenzustand Laptop zu Phone muss sich im Browser beweisen.
- Die Handy-Bilder sind nur 375 px breit und wirken auf scharfen Displays weich.
