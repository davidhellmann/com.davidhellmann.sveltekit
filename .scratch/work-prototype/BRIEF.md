# Prototyp der Work-Detailseite

## Ziel

David will im Browser spüren, ob sich Scrollen, Rahmen und Farbwechsel gut anfühlen. Es gibt zwei Elyx-Entwürfe, beide werden als eigener Prototyp gebaut, jeder mit drei Projekten:

| Prototyp   | Entwurf in Elyx                         | Ordner hier |
| ---------- | --------------------------------------- | ----------- |
| Bühne      | `elyx/proposals/work/kombi-buehne/`     | `buehne/`   |
| Farbräume  | `elyx/proposals/work/kombi-kapitel/`    | `kapitel/`  |

Projekte: `rb-leipzig`, `best-website-gallery`, `stempelwiese`. Jedes braucht Desktop und Mobile. Mobil gibt es in Elyx nur für RB Leipzig, die anderen beiden daraus ableiten.

## Aufbau

Schlichtes HTML, CSS und JavaScript ohne Build. Kein Svelte und nichts aus `src/`.

- `index.html?projekt=rb-leipzig` und so weiter, ohne Angabe RB Leipzig. Eine Seite, eine Vorlage für alle drei.
- `projects.js` enthält je Projekt genau die Angaben, die später in Craft stehen: Projektfarben, Hauptfarbe, Akzentfarbe, Kante, Texte, Blöcke mit Bildnummern. Alles andere rechnet der Code aus: Farbe von Rahmen, Navigation und Schrift, der Einstieg, „Alle Bilder“ und die Art eines Bildes aus seinen Maßen.
- Keine Sonderfälle im Code für ein bestimmtes Projekt. Braucht es doch einen, gehört er in die NOTES.
- Der Wechsel zwischen den Projekten läuft über den vorhandenen Bereich „Previous / Next“ am Seitenende, der hier die drei Projekte verbindet. Keine zusätzliche Bedienleiste auf der Seite.

Fertig vorbereitet in `shared/`, bitte nicht verändern:

- `fonts/` Geomanist, Bitter und JetBrains Mono
- `vendor/` GSAP und ScrollTrigger
- `img/<projekt>/full/NN.webp` und `img/<projekt>/small/NN.webp` (480 px breit, für gedimmte und kleine Bilder), dazu `img/me-hi.png`
- `images.json` mit Nummer, Originalname und Maßen. Die Nummern folgen der Bildreihenfolge in `elyx/content/work/<projekt>.md`.

## Verhalten

- Scrollen bleibt nativ: kein Smooth-Scroll-Ersatz, kein Kapern des Scrollrads, kein Einrasten.
- Feststehendes über `position: sticky`, GSAP ScrollTrigger nur für den Fortschritt. Nur `transform`, `opacity` und `clip-path` animieren.
- Die Scrollstrecke einer Szene ist begrenzt, lange Seiten laufen schneller statt länger.
- Rückwärts scrollen, schnell scrollen, neu laden mitten auf der Seite und Größe ändern müssen funktionieren.
- `prefers-reduced-motion` und ohne JavaScript-Animation: nichts steht fest, alle Inhalte sind erreichbar.
- Niedrige Fenster (etwa 1280 × 720) bedenken, der Rahmen muss samt Navigation hineinpassen.
- Klick auf ein Bild in „Alle Bilder“ öffnet eine einfache Großansicht (natives `dialog`), mit Escape, Pfeiltasten und sichtbarem Fokus.
- Hover verschiebt nie das Layout.
- Bilder außerhalb des Sichtbereichs erst bei Bedarf laden, Maße immer angeben.
- Mobil liegt die Navigation unten, kein waagerechtes Überlaufen der Seite.

## Gestaltung

- Rahmen flach und abstrakt, kein 3D, keine Kameras, Tasten, Schatten oder Spiegelungen.
- Aussehen aus dem Elyx-Entwurf übernehmen, vorher rendern und ansehen. Was in Bewegung nicht überzeugt, darf besser gelöst werden, kurz in den NOTES.
- Davids Geschmack: hochwertig und ruhig, wenige und nie gestapelte Linien, Nummerierung nur mit Bedeutung, schlichte Beschriftungen, nichts erfinden.
- Kleiner Text braucht mindestens 4,5:1 Kontrast, große Schrift 3:1.
- Texte aus `elyx/content/work/`.

## Prüfen

Der Server läuft schon: `http://localhost:4700/<ordner>/`. Bitte keinen weiteren starten und ihn nicht beenden.

Im Browser ansehen, alle drei Projekte bei 1440 × 900 und 390 × 844, dazu RB Leipzig bei 1280 × 720. Jede Szene am Anfang, in der Mitte und am Ende, vor- und rückwärts. Reduzierte Bewegung prüfen. Die Konsole muss frei von Fehlern sein. Dafür zuerst die Browser-Werkzeuge von T3 (`preview_*`) nutzen, jeweils mit eigenem Tab, weil der andere Thread gleichzeitig arbeitet.

## Grenzen

- Nur im eigenen Ordner schreiben. `src/`, `elyx/`, `shared/` und der andere Prototyp bleiben unverändert.
- Keine `.env`-Dateien lesen, nichts installieren, committen oder pushen.
- Alles liegt lokal, keine Anfragen an fremde Server.

## Abgabe

Prototyp und `NOTES.md` (höchstens eine Seite: Abweichungen vom Entwurf, was sich gut anfühlt, was noch hakt, was für den Einbau in SvelteKit wichtig ist). Danach auf Deutsch kurz berichten, was wirklich im Browser geprüft wurde und was nicht.
