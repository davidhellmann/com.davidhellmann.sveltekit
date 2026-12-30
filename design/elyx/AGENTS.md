# Elyx: davidhellmann.com

## Wo liegt was?

| Ordner | Inhalt |
| --- | --- |
| `design/` | **Hier arbeiten wir. Immer der neueste Stand.** |
| `design/website/home/` | Startseite: `home-1440`, `home-1728`, `home-390`, dazu `project-cards-1440` mit allen fünf Projektkarten |
| `design/website/work/` | Übersicht (ohne Filter, dazu `parts/overview-hover`), Detail (RB Leipzig), `detail-small` für Projekte mit nur einem Bild, `lightbox`, Bausteine `parts/project-facts` und `parts/phone`, `blocks-1728` mit allen CMS-Blöcken |
| `design/website/projects/` | Projektseite (V5): `parts/bentos`, Name und Knopf frei über jedem Bento, alle im selben Raster |
| `design/website/blog/` | Übersicht, `overview-menu` (offenes Kategorien-Menü), Kategorie, Beitrag (`post`, `post-photos`), `blocks-1728` (Inhaltsblöcke), `contents-1728` (Varianten des Inhaltsverzeichnisses) |
| `design/website/photos/` | Übersicht, Galerie, Großansicht |
| `design/website/about/` | About |
| `design/website/shared/` | Kopfzeile, Footer, Seitentitel: für alle Seiten |
| `design/website/home/parts/` | Bausteine der Startseite |
| `design/logo/` | Logoblatt |
| `design/system/` | Tokens, Oberflächen mit Schatten, Icons, Logo, Geräte |
| `vorschlaege/` | Die Projektkarten der Startseite, von David freigegeben und so gebaut. `slideshow.elyx`: Fotos im Vollbild. Gebaut ist V1 mit Aufruf A; der Strich unter dem Foto ist weggefallen, die Zeit füllt den Knopf in der Leiste. V2 und Aufruf B wurden verworfen. |
| `resources/` | Bilder, Schriften, Icons. Nur was die Entwürfe wirklich benutzen. |

Bei jeder Seite ist `…-1728` die Basis, `…-1440` eine Instanz davon, `…-390` das Handy. Entworfen wird von groß nach klein.

## Regeln

- `design/` ist immer der neueste Stand. Keine Varianten wie `-neu` oder `-2` darin.
- Ältere Stände liegen in der Git-Historie, nicht in einem Archivordner.
- Werte kommen aus `design/system/`. Fehlt ein Wert, erst eine vorhandene Stufe nehmen, dann einen Token anlegen.
- Farben immer in OKLCH. `elyx normalize` wandelt andere Schreibweisen um.
- Schalter und Filter auf dem Seitengrund nutzen `surface.wellPaper`, auf der blauen Fieldbook-Karte `surface.well`.
- Erfinde keine Inhalte.
- Render-PNGs gehören nicht in dieses Projekt.

## Einstiege und Pagination

- Hauptseiten beginnen mit `pageSentence`: ein fetter Satz, links, Anfang dunkel, Rest grau. Kategorieseiten mit `pageWord`: ein fettes Wort. Lange Wörter werden kleiner, bis sie passen.
- Kategorien: Knopf unter dem Einstieg, das Menü klappt darunter im Seitenfluss auf. Knopf und Menü bleiben beim Wechsel stehen.
- Pagination: immer mittig, 24 Einträge pro Seite, bei Blog und Photos. Sie wird eine Komponente mit einem Prop: `full` ist Standard am Desktop, `simple` auf kleinen Bildschirmen.
- Beiträge beginnen mit `pageHeading`: Titel links, größer als der Satz (116, 97, am Handy 42), ganz dunkel, darunter Datum und Kategorie. Galerien ebenso.

## Galerien

- `photos/parts/photo-grid`: Masonry, drei gleich breite Spalten, 24 px Abstand, Fotos in ihrem eigenen Format. Immer in die kürzeste Spalte, die letzten neun so verteilt, dass unten alles bündig endet. Am Handy eine Spalte.
- Bei Hover steht unten im Foto eine Karte mit Brennweite, Blende, Zeit und ISO (`photos/parts/exposure`): vier gleiche Felder, gravierte Linien dazwischen, Fläche `surfaces.cardOnPhoto` mit weißem Schein oben und unten. Klick öffnet groß und ungeschnitten.
- Einstieg: Satz aus Name, Anzahl, Kamera und Datum, darunter das Objektiv. Fehlt etwas, entfällt der Teil.

## Beiträge

- Eine Vorlage für alles: `post-1728` zeigt Code, `post-photos-1728` Fotos und Zwischenüberschriften.
- Reihenfolge: Titel, Titelbild, Text, Topics, neuerer und älterer Beitrag. Links läuft das Verzeichnis mit. Was fehlt, entfällt.
- Der erste Absatz wird automatisch größer (`prose.lead`). Text höchstens 720 px, Einleitung 1000 px, Bilder und Code die ganze Spalte.
- Textspalte bei 330 px, nicht bei 224 wie in den Listen: Das Verzeichnis braucht für Dateinamen mehr Platz.
- Neuerer und älterer Beitrag, Galerien und Projekte haben dieselbe Navigation (`shared/entry-navigation`): links und rechts außen der runde Pfeilknopf aus der Pagination, mittig zu Titel und Angaben. Keine Bilder, keine Beschriftung.
- Über der Navigation steht eine Linie wie auf der Home, darunter 96 px Luft (Handy 48). Der Kopf der Codeblöcke klebt nicht.
- Alle hellen Knöpfe: Hover hebt 2 px, bei Klick liegt der Knopf fast flach auf: Form bleibt, der Schatten wird zur scharfen Kante (`surfaces.buttonHover`, `buttonPressed`, `shared/button-states`).
- Icon-Knöpfe sind immer rund und 44 px groß, auch Pause (`shared/pause-button`). Bei Bändern über beide Ränder steht Pause mittig darunter.
- Verzeichnis: Der aktive Punkt wird blau (`c.t.accent`), nie fetter. Sonst springt der Text.
- Titel mit `text-wrap: balance`. Darüber der Knopf „All posts“.
- Datum, Kategorie und Topics (`parts/post-date`) kleben ganz unten links am Bildschirmrand. Reicht die Höhe nicht für Verzeichnis und Angaben, stehen sie über dem Verzeichnis und scrollen mit weg. Kategorie und Topics sind Links. Unter 1180 px stehen Datum und Kategorie unter dem Titel, Topics am Ende.
- Code-Theme: Synthwave ’84 in Hell (`parts/tokens`, `syntax`).
- Ist das erste Bild im Text dasselbe wie das Titelbild, erscheint es nur einmal.
- Frühere Fassung: `archiv/seiten/blog-post-v1`.

## Tokens

```elyx
import "../../system/tokens/colors.elyx" as c      // c.t.ink
import "../../system/tokens/space.elyx" as space   // space.step.s-24, space.gap.card, space.page.max
import "../../system/tokens/radius.elyx" as rad    // rad.r.card
import "../../system/tokens/type.elyx" as font     // font.size.lg, font.leading.text
import "../../system/surfaces.elyx" as surface     // frame : surface.card
```

Die Abstände schalten auf dem Handy um. Dafür steht oben in der Datei `@with-context(viewport=mobile)`.

## Befehle

```bash
elyx render design/website/home/home-1440.elyx -o "$TMPDIR/out.png"
elyx normalize -w design/website/home/home-1440.elyx   # eine Datei pro Aufruf
elyx diagnostics                                       # ganzes Projekt, muss fehlerfrei sein
```

## Stolperstellen

- Tokens können keine Schatten. Deshalb liegen sie in `design/system/surfaces.elyx`.
- Prozentwerte als Breite gehen nicht als Token (90 % wird zu 0,9 px). `90%` direkt hinschreiben.
- `ref`, `shape`, `type` gehen nicht als Import-Name, `icon` nicht als Ebenenname.
- `children:` wirkt auf einer Instanz nicht. Inhalt kommt per `overrides: [insert(inhalt, after = .nil)]` hinein.
- Eine Instanz erbt Breite und Höhe der Vorlage. Soll sie sich am Inhalt ausrichten: `width: .auto`, `height: .auto`.
- Text ohne `fill` ist unsichtbar.

## Work-Detail

- Neutral. Die Projektfarben stehen nur als kleine Etiketten mittig unter dem Fenster, Klick kopiert den Wert.
- Reihenfolge: Satz, großes Fenster, Farben, Angaben mit Icons, Text, More pages, Handys, Previous und Next project (`shared/entry-navigation`). Was in Craft fehlt, entfällt.
- Angaben immer in dieser Folge: Client, Made at, With, My part, Year, Website. Vier Angaben in vier Spalten, sonst drei.
- More pages ist eine Wand (V8): alle Seiten in voller Länge, versetzt, ohne Browserleiste. Drei Spalten, am Handy zwei. Jede Seite kommt in die kürzeste Spalte. Höhe 1080 (Handy 640), „View all“ klappt auf. Passt alles hinein, entfällt der Knopf.
- Nur das große Fenster oben scrollt für sich: 0,8 Sekunden still halten, ein Ring füllt sich, dann ist es frei. Am Mauszeiger steht dabei „Activate scroll“, danach „Scroll“ (`parts/scroll-hint`). Beim ersten Zeigen rückt die Seite 15 % weiter und wieder zurück. In der Wand scrollt nichts. Klick auf ein Bild öffnet die Lightbox.
- Handys (`parts/phone`) ohne Fläche, als langsames Band über beide Ränder, mit Pause-Knopf. Passen alle nebeneinander, stehen sie still.
- Frühere Runden: `archiv/vorschlaege/work-detail*` und `archiv/seiten/work-detail-v1`, `work-detail-v2` (Raster mit Fenstern).

## Projects und About am Handy

- Projects (`projects/parts/bentos-phone`): Icon, Name und Status, darunter die Beschreibung. Große Kachel 342 × 320, zwei kleine 165 × 220 nebeneinander, dann der Knopf in voller Breite. Bei allen fünf gleich.
- About (`about/about-390`): Zeichnung über dem Text, Abzüge 250 px hoch über beide Ränder, Laufbahn mit Firma und Jahren untereinander.
