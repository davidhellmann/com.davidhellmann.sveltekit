# Elyx: davidhellmann.com

Fundament für Entwürfe zu davidhellmann.com. Es bildet ab, was der Code am 26.12.2026 nutzt. Neu erfunden sind nur die Geräterahmen und der Menüpunkt „projects.“.

## Regeln

- Jeder Entwurf liegt in einem eigenen Ordner: `proposals/<bereich>/<name>/`, zum Beispiel `proposals/work/opus/`.
- Ändere keine Tokens, Komponenten, Screens oder Inhalte und keine Entwürfe anderer. Brauchst du etwas anders, überschreibe es auf deiner Instanz oder lege eine eigene Datei in deinen Ordner.
- Erfinde keine Inhalte. Steht in `content/` „fehlt“, bleibt es offen.
- Render-PNGs gehören in ein temporäres Verzeichnis, nicht ins Projekt.

## Struktur

| Ordner                          | Inhalt                                                                             |
| ------------------------------- | ---------------------------------------------------------------------------------- |
| `foundation/overview.elyx`      | Übersicht: Farben, Schriften, Typo-Skala, Abstände, Radien, Schatten               |
| `tokens/`                       | Tokens mit den Namen aus `src/lib/styles/tokens.css`                               |
| `components/`                   | Komponenten, per `meta.code` mit der Svelte-Datei verknüpft                        |
| `screens/`                      | Ist-Zustand von `/work` und `/work/rb-leipzig`, je 1440 und 390                    |
| `content/work/`                 | 13 Work-Projekte mit Texten, Metadaten und Bilderlisten, Einstieg: `README.md`     |
| `resources/images/covers/`      | Titelbild pro Projekt                                                              |
| `resources/images/work/<slug>/` | alle Bilder von rb-leipzig, fanatic, auto-raum-zeit-salzburg, best-website-gallery |
| `proposals/`                    | deine Entwürfe                                                                     |

## Kontext: Desktop und Mobile

Es gibt eine Achse: `viewport`. Ohne Angabe gilt Desktop (1440). Für Mobile (390) steht oben in der Datei, nach den Imports:

```elyx
@with-context(viewport=mobile)
file {}
```

Größen und die mobilen Fassungen von Header, Footer, Work-Karte, Hero und PrevNext schalten dann um. Lege Desktop und Mobile in getrennte Dateien.

## Tokens

```elyx
import "tokens/colors.elyx" as c      // c.colors.color-neutral-900
import "tokens/alphas.elyx" as a      // a.alphas.color-white-a10 = weiß mit 10 %
import "tokens/typography.elyx" as t  // t.families, t.weights, t.tracking, t.leading*
import "tokens/sizes.elyx" as s       // s.text*, s.layout.spacing-fluid, s.layout.content-width
import "tokens/lengths.elyx" as l     // l.spacing, l.containers, l.radii, l.blurs, l.aspects
```

- **Schriftgröße:** Die Seite gleicht alle Schriften per `font-size-adjust` an Bitter an. Nimm deshalb die Gruppen, die zur Schrift passen:

  | Schrift                                   | Größe                  | Zeilenhöhe                |
  | ----------------------------------------- | ---------------------- | ------------------------- |
  | `font-serif`, normal                      | `textSerif`            | `leadingSerif`            |
  | `font-serif`, `font-weight-extrabold`     | `textSerifBold`        | `leadingSerifBold`        |
  | `font-mono`                               | `textMono`             | `leadingMono`             |
  | `font-sans`, `font-weight-medium`         | `textSans`             | `leadingSans`             |
  | `font-sans`, `font-weight-bold`           | `textSansBold`         | `leadingSansBold`         |
  | `font-decorative`, `decorative-extrabold` | `textDecorative`       | `leadingDecorative`       |
  | `font-decorative`, `decorative-normal`    | `textDecorativeMedium` | `leadingDecorativeMedium` |

  `textCss` enthält die reinen CSS-Werte zum Nachschlagen.

- **clamp():** gerechnet mit 1vi = 14,4 px (1440) und 3,9 px (390), 1rem = 16 px. Beispiel `text-7xl`: 14,85 × 14,4 + 0,08 × 16 = 215,12.
- **spacing-fluid:** entspricht `--col-gap` aus `src/lib/styles/layout.css`, linear von 8 px bei 320 bis 48 px bei 1536. Das ergibt 44,84 bei 1440 und 10,3 bei 390.
- **Schatten:** Elyx-Tokens können keine Schatten. Kopiere sie aus `tokens/shadows.elyx`.

## Komponenten

| Datei               | Exporte                                                                                    |
| ------------------- | ------------------------------------------------------------------------------------------ |
| `header.elyx`       | `header`, `headerProjects` (Vorschlag mit „projects.“), `nav`, `navProjects`, `navItem`    |
| `footer.elyx`       | `footer`, `serviceLink`                                                                    |
| `headline.elyx`     | `headlineH1` mit Varianten H2 bis H6, `pageTitle`                                          |
| `labels.elyx`       | `category`, `pill`                                                                         |
| `link.elyx`         | `linkPrimary` („This way!“) mit Varianten Secondary und Outline, `linkInline`              |
| `work-card.elyx`    | `workCard` mit Varianten `workCardStart` und `workCardEnd`, `metaRow`                      |
| `browser-card.elyx` | `browserCard`                                                                              |
| `work-hero.elyx`    | `workHero`, `colorDot`                                                                     |
| `prev-next.elyx`    | `prevNext`                                                                                 |
| `polaroid.elyx`     | `polaroid`, `tape`                                                                         |
| `devices.elyx`      | `laptop`, `desktopBrowser`, `tablet`, `phone`, je mit heller Variante (`laptopLight` usw.) |

Aktiver Menüpunkt: `menu {nav1 {work {activeBar {display: .visible}}}}`.

### Bild tauschen

```elyx
import "components/devices.elyx" as d
import "resources/images/work/fanatic/fanatic_website_image_02.jpg" as shot

myLaptop = frame : d.laptop {
  lid {display {picture {fill: {image: {ref: shot, sizing: .fill}}, height: 4192px}}}
}
```

- `height` = Breite des Rahmens × Bildhöhe / Bildbreite. Die Maße stehen in `content/work/<slug>.md`.
- Der Weg zum Bild: `lid {display {picture}}` beim Laptop, `display {picture}` bei den anderen Geräten, `view {picture}` bei der Browser-Karte, `image {picture}` bei der Work-Karte.
- Gerätegröße: `width` und `height` auf `display` setzen, der Rahmen passt sich an.
- Scrollposition: `picture {top: -600px}`. Das lohnt nur bei Bildern, die laut Bilderliste eine ganze Seite zeigen.

## Befehle

Aus dem Ordner `elyx/`:

```bash
elyx render screens/work-desktop.elyx -o "$TMPDIR/out.png"
elyx render proposals/work/opus/index.elyx --ref meinScreen -o "$TMPDIR/out.png"
elyx render components/header.elyx --context viewport=mobile -o "$TMPDIR/out.png"
elyx normalize -w proposals/work/opus/index.elyx   # eine Datei pro Aufruf
elyx diagnostics                                   # ganzes Projekt, muss fehlerfrei sein
```

## Stolperstellen in Elyx

- Text ohne `fill` ist unsichtbar.
- `opacity` an einer einfarbigen Füllung wird ignoriert. Nimm `tokens/alphas.elyx` oder `opacity` auf der Ebene.
- `fill.image.ref: x` als Überschreibung wirkt nicht. Setze das ganze `fill`, wie oben.
- `icon` ist als Ebenenname nicht erlaubt.
- `elyx normalize` entfernt `use`-Zeilen, wenn keine Textebene der Datei die Schrift nutzt. Lass `fontSpecimen` in `tokens/typography.elyx` stehen und importiere die Schriften über diese Datei.
- Rahmen mit automatischer Größe landen frei auf dem Board versetzt. Lege sie in einen Rahmen mit fester Größe oder in einen Stack.
- SVG-Icons lassen sich nur einfärben, wenn sie schwarz sind (`currentColor` geht).

## Abweichungen vom Original

- Neon-Farben und `accent-pink` sind auf der Seite kräftiger als sRGB. Hier sind sie auf sRGB begrenzt.
- Links haben einen geraden statt gewellten Unterstrich, ohne eigene Linienfarbe.
- Der Hintergrundverlauf der Work-Seiten hängt live am Fenster. In den langen Screens läuft er von links nach rechts.
- Header und Menü sind live fixiert. In den Screens stehen sie dort, wo sie vor dem Scrollen sind.
- Automatische Silbentrennung gibt es nicht, Trennungen sind von Hand gesetzt.
- Zeilenhöhen rundet der Renderer auf ganze Pixel. Lange Texte sind dadurch wenige Pixel kürzer.
- Seitentitel laufen etwa 1 % schmaler, weil die Seite Buchstaben einzeln setzt und dabei die Unterschneidung verliert.
- Klebestreifen haben gerade statt leicht schräg beschnittene Kanten. Größe und Drehung sind fest statt zufällig.
