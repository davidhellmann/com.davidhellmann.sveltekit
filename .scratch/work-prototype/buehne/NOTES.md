# Bühne: Notizen zum Prototyp

`index.html?projekt=rb-leipzig | best-website-gallery | stempelwiese`. Mit `&bewegung=aus` erscheint die ruhige Fassung.

## So funktioniert es

Alle Inhalte liegen in einem langen Streifen. Er läuft zweimal: hell im Rahmen, gedimmt dahinter. Jedes Bild der Szene hängt nur von der Scrollposition ab, deshalb sieht sie vorwärts, rückwärts und nach einem Sprung gleich aus.

**Gegen die Unruhe hinter dem Rahmen** gilt eine Regel für alle Projekte: Selbst reines Weiß oder Schwarz bleibt dort unter einem Kontrast von 1,7:1 zum Boden (Wand am Einstieg 2,1:1). Dazu sind die Kopien sehr grob aufgelöst, große Schrift zerfällt zu Flächen. Keine Sonderfälle pro Projekt.

**Länge** bei 1440×900: RB Leipzig 10.861 px, BWG 6.676 px, Stempelwiese 6.880 px. Bei 390×844: 7.681, 3.994 und 3.944 px. Lange Seiten laufen schneller durch als kurze.

## Abweichungen vom Entwurf

- Text zwischen zwei Bildblöcken läuft durch den Rahmen statt daneben. So reißt die Szene nicht ab. Text am Ende steht normal auf der Seite.
- „Erster Entwurf“ und „Zweiter Entwurf“ sitzen als Schild unten im Rahmen, nicht darüber.
- RB Leipzig zeigt im Durchlauf zwei statt drei Seiten, der Länge wegen.
- Handy: Der Einleitungstext steht vor dem Rahmen, der Rahmen ist höher als im Entwurf, das Porträt scrollt mit weg.
- Die Titelgröße ist auch durch die Fensterhöhe begrenzt, damit der Rahmen im ersten Bild sichtbar bleibt.

## Was sich gut anfühlt

- Der Rahmen steht wirklich still, der Farbwechsel an der Kante trägt den Übergang.
- Der Wechsel zum schmalen Rahmen erklärt die Handy-Ansichten ohne Text.
- Neu laden, Fenster ändern und Handy drehen führen an dieselbe Stelle zurück.

## Was noch hakt

- Die zweite BWG-Seite ist 7.440 px hoch und läuft etwa fünfmal so schnell wie der Finger. Zum Lesen ist die Großansicht da.
- Handy-Bilder sind nur 375 px breit und auf scharfen Displays weich.
- Weiß auf dem Rot von RB Leipzig hat 3,96:1. Das reicht nur für große Schrift.
- Unter 480 px Fensterhöhe, also beim Handy im Querformat, erscheint die ruhige Fassung.
- Nur in Chromium geprüft. Safari auf einem echten iPhone fehlt, vor allem Adresszeile und Ruckeln.

## Für den Einbau in SvelteKit

- Die ruhige Fassung vom Server ausliefern. Die Klasse `.bewegt` schaltet die Szene erst im Browser ein.
- GSAP wie die übrigen Bibliotheken als Action nachladen und die Szene beim Seitenwechsel mit `beenden()` abräumen.
- `sticky` braucht Vorfahren ohne `overflow: hidden`, sonst `overflow: clip` nehmen.
- Bildmaße müssen aus Craft kommen, die Strecken werden daraus berechnet. Für die gedimmten Kopien reicht eine etwa 130 px breite Bildgröße.
- Das eigene Merken der Scrollposition mit dem von SvelteKit abstimmen, sonst springen beide.
- Craft braucht je Projekt nur Farben, Kantenform, Texte und die Reihenfolge der Blöcke (siehe `projects.js`).
