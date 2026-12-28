# Runde 2: Die drei Entwürfe zusammenbringen

## Worum es geht

David findet an allen drei Entwürfen für die Work-Detailseite etwas gut und möchte sie verbunden sehen. Vor allem mag er, dass jede Projektseite einen eigenen Charakter bekommt, ein bisschen Branding. Die lila Hauptnavigation darf sich pro Projekt umfärben, auf `/photos` passiert das heute schon.

Seine offene Frage: Woher weiß die Seite, welchen Stil sie zeigen soll? Der Entwurf muss das mit beantworten. Deshalb zeigt er drei sehr verschiedene Projekte, die aus denselben Bausteinen und wenigen Feldern entstehen.

## Was aus welchem Entwurf kommt

- **Neon** (`neon/`): Der Einstieg. Viele Seiten des Projekts liegen als Fläche da, eine leuchtet auf und landet im Gerät. Diese Szene gehört auf die Seite selbst, nicht nur in ein Scroll-Board.
- **Opus** (`opus/`): Das Gerät bleibt stehen, die ganze Webseite läuft gedimmt dahinter durch. Dazu der Vergleich v1/v2, die Reihe der Handy-Ansichten, Davids Sätze als große Statements und alle Bilder klein am Ende.
- **Astra** (`astra/`): Farbflächen aus den Projektfarben übernehmen die Seite, der große Titel in Geomanist, und eine Kante aus dem Projekt läuft über den Bildrand hinaus.

Zusammenbringen heißt nicht, alles hintereinander zu stapeln. Jede Seite braucht einen Höhepunkt und ruhige Stellen. Weglassen ist erlaubt, wenn das Ergebnis besser wird. In den NOTES dann kurz begründen.

## Bekannte Schwächen, die nicht wiederkommen sollen

- Opus: Der Zwischenzustand von Laptop zu Handy sah wie ein Tablet aus. Die Trennlinie im Vergleich schnitt durch Schlagzeilen.
- Astra: Nur fünf Bilder bei RB Leipzig. Kleine, dünne dunkelblaue Schrift auf Rot ermüdet. Alte Handys mit Home-Button.
- Neon: Viel technischer Kleintext („Full page in viewport“). „Alle Ansichten“ zeigte nur 15 von 37 Bildern. Geräte vor Kacheln wirkten wie eine Produktseite von der Stange.

## Drei Projekte

| Projekt              | Warum                           | Farben (aus Craft)                                                              |
| -------------------- | ------------------------------- | ------------------------------------------------------------------------------- |
| RB Leipzig           | viel Material, dunkel und laut  | `#ff0037` `#ffffff` `#03122d`                                                   |
| Best Website Gallery | nur 3 Bilder, sachlich          | `#e6e6e6` `#ff2235` `#fafbfb` `#1a2633` `#17212c`                               |
| Stempelwiese         | hell, rosa, verspielt, 5 Bilder | `#d04d6d` `#faf9f2` `#fbb5b9` `#f7c1c2` `#a8d7d2` `#367c8d` `#e7e4d6` `#3d2f29` |

Texte und Bildlisten stehen in `elyx/content/work/`, die Bilder in `elyx/resources/images/work/<projekt>/`. Die Bilder der Stempelwiese liegen dort seit eben, ihre Inhaltsdatei nennt sie noch „nicht lokal“. RB Leipzig hat die Schräge als Kante, die Stempelwiese hat in ihrem eigenen Design Zacken und Wellen, Best Website Gallery ein gerades Raster.

## Pflegemodell in Craft

Der Stil hängt am Projekt im CMS, nicht an der URL. `colors` gibt es in Craft schon, aber ohne Rollen. Ausgangspunkt, den ihr am Entwurf prüft und gern vereinfacht:

**Pro Projekt**

- Hauptfarbe (Fläche) und Akzentfarbe. Schriftfarbe und Navigation rechnet der Code daraus aus, mit ausreichendem Kontrast.
- Kante: gerade, schräg oder Zacken. Voreinstellung: gerade.

**Pro Abschnitt**, als Matrix-Block im vorhandenen Feld `contentBuilderWork`

- wenige Blocktypen, zum Beispiel Gerät mit Durchlauf, Vergleich, Handy-Reihe, Statement
- Bilder, optional ein kurzer Text

**Automatisch**

- Einstieg und „Alle Bilder“ entstehen ohne Pflege aus den vorhandenen Bildern.
- Ob ein Bild ganze Seite, Fenster oder Handy ist, ergibt sich aus seinen Maßen. Eine Korrektur von Hand ist nur für Ausnahmen da.
- Ohne neue Angaben zeigt ein Projekt eine ordentliche Standardseite im heutigen Dunkel mit lila Navigation. Alle 13 Projekte funktionieren also ab dem ersten Tag.

Nichts im Entwurf darf Handarbeit brauchen, die in diesem Modell nicht vorkommt. Wenn etwas doch nötig ist, gehört es offen in die NOTES.

## Was abzugeben ist

Im eigenen Ordner:

1. `rb-leipzig-desktop.elyx` (1440) und `rb-leipzig-mobile.elyx` (390), vollständige Seiten von der Navigation bis zum Footer
2. `best-website-gallery-desktop.elyx` und `stempelwiese-desktop.elyx`, vollständige Seiten
3. `scroll-sequence.elyx`: der wichtigste Übergang in 4 bis 6 Zuständen
4. `cms.elyx`: ein Board, das für die drei Projekte zeigt, welche Angaben in Craft stehen und was daraus auf der Seite wird, samt den drei Farben der Navigation. Für David lesbar, ohne Fachjargon.
5. `index.elyx`: Übersicht über alles
6. `NOTES.md`, höchstens eine Seite: Idee, was woher kommt, was weggelassen wurde, endgültiges Pflegemodell, technisch Heikles, eigene Überschriften

## Davids Geschmack

- hochwertig und ruhig, auch wenn die Farben laut sind
- Nummerierung nur, wenn sie etwas bedeutet
- wenige Linien, nie gestapelt
- Hover verschiebt nie das Layout
- schlichte Beschriftungen, keine technischen Kleintexte, keine erfundenen Zahlen, Zitate oder Fakten
- Es soll erkennbar davidhellmann.com bleiben: Geomanist, Bitter, Form der Navigation, Footer.

## Regeln

- Zuerst die Skills `elyx` und `elyx-code` sowie `elyx/AGENTS.md` lesen, dann die drei Entwürfe samt NOTES ansehen, gerendert und nicht nur als Quelltext.
- Tokens und Komponenten aus `elyx/` benutzen.
- Nur im eigenen Ordner schreiben. Alles andere in `elyx/` und der Website-Code bleiben unverändert. Fehlt etwas in der Foundation, im eigenen Ordner lösen und in den NOTES nennen.
- Keine `.env`-Dateien lesen. Nichts committen oder pushen.
- Jeden Screen rendern, ansehen und nachbessern. `elyx diagnostics` muss für den eigenen Ordner ohne Fehler und Warnungen durchlaufen.
- Zum Schluss auf Deutsch kurz berichten: was entstanden ist, was geprüft wurde, was schwach oder offen ist.

## Nachtrag von David: abstrakte Geräte

Gilt vor allem anderen in diesem Briefing, wo von Laptop, Handy oder Gerät die Rede ist.

- Geräte sind nur schlichte, flache Rahmen, zum Beispiel in einer Projektfarbe. Das Format reicht, um Desktop und Handy zu unterscheiden.
- Kein 3D, keine Laptop-Unterteile, Scharniere, Kameras, Tasten, Spiegelungen oder Metallverläufe.
- Die Geräte aus `components/devices.elyx` und aus den ersten Entwürfen deshalb nicht übernehmen, sondern im eigenen Ordner einen einfachen Rahmen anlegen.
- Die Rahmenfarbe ergibt sich automatisch aus den Projektfarben und braucht kein eigenes Feld in Craft.
