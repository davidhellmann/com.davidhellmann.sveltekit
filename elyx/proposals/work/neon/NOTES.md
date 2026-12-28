# Work-Detailseite — Richtung „Die Fläche“

## Idee

Statt 37 Screenshots endlos in gleichförmigen Browser-Karten zu stapeln, bricht die Detailseite bewusst auf eine dunkle, vollflächige Arbeitsfläche (1440 px) aus. Alle Projektseiten liegen flach und abgedunkelt (`opacity: 0.24–0.36`) als räumliche **Umgebung** bereit; beim Scrollen fährt der Blick gezielt zu kuratierten Stationen, hebt eine Seite in voller Schärfe in einen präzisen **Geräterahmen** (Laptop, Studio-Browser oder Smartphone) und fährt danach weiter. Ganze Webseiten scrollen im gepinnten Gerät ruhig durch (Hex-Prinzip), während Einzelbildschirme (Mobile-Screens, Menüzustände) statisch im passenden Rahmen stehen. Bei Projekten mit wenig Material (Best Website Gallery, 3 Bilder) trägt das Prinzip über lange vertikale Seitenbahnen statt dichter Kacheln; auf Mobile (390 px) wird die Fläche eigenständig als wischbarer horizontaler Raumstreifen mit angeschnittenen Nachbarblättern gelöst.

## Bausteine

- **Projektheader**: Meta-Zeile (`T.`, `Y.`, `C.`, `A.`), echte Projektfarben (`colorDot`), externer Projektlink, großer Bitter-Titel, kurzer Einstiegsabsatz und Disziplinen.
- **Eigene Studio-Geräterahmen (`devices.elyx`)**: `studioLaptop`, `studioBrowser`, `studioPhone` (9:16 ohne Beschnitt) und ungerahmte `surfaceSheet`-Blätter für die Umgebung.
- **Räumliche Bühne (Hero Stage & Scroll-Sequenz)**: Kamera-Fahrt über die Fläche -> Zoom ins Gerät -> Scrollen der ganzen Seite im Display -> Zoom-Out zur nächsten Station. Bei `prefers-reduced-motion` direktes statisches Split-Layout mit Tab-Wahl und nativ scrollbarem Rahmen.
- **Editorial Splits & Vergleiche**: Davids Text abschnittsweise direkt neben den passenden Stationen (z. B. Spielerprofil, Entwurf V1/V2, Mobile-Trio).
- **Kontaktbogen („Alle Ansichten“)**: Ruhiges 5-Spalten-Raster (Mobile: 2 Spalten) mit Filter (`All`, `Desktop`, `Mobile`) und Lightbox-Klick — kein Screenshot geht verloren, Hover verändert nie das Layout.

## Eigene kurze Überschriften

- RB Leipzig: `Vertrautes weiterführen`, `Konzept & Stil`, `Auf dem Smartphone`, `Alle Ansichten` (und in der Scroll-Sequenz: `Neuer Anstrich für 2017`).
- Best Website Gallery: `Detailansicht in voller Länge`, `Suche, Tags & Farben`.
- Alle Fließtexte, Metadaten, Links, Disziplinen und Projektfarben stammen unverändert aus `content/work/`.

## CMS-Pflege pro Projekt (Craft CMS)

Minimaler Zusatzaufwand über bestehende Bild-Assets hinaus:

1. **Bildrolle** pro Asset (oder kuratierte Auswahl von 2–5 Fokus-Bildern): `focus` vs. `environment` (Standard: `environment`).
2. **Ansichtstyp** pro Bild (teilweise automatisch aus `height / width` ableitbar): `full-page` (scrollable im Gerät), `viewport` (ein Fenster/Menüzustand, statisch), `mobile` (Smartphone-Rahmen, statisch).
3. **Optional pro Fokus-Station**: kurzes Textsegment (oder vorhandener Projekttext in Absätzen) + optionale kurze Überschrift + Geräterahmen (`laptop` / `browser` / `phone`). Fehlt die Zuordnung, fällt die Seite automatisch auf das erste lange Bild im Laptop + Kontaktbogen zurück.

## Technisch heikel (SvelteKit + GSAP)

- **37 hochauflösende Bilder & Speicher**: Die Umgebung zeigt viele Seiten gleichzeitig — zwingend responsive Bildgrößen (`srcset`/Thumbnails für abgedunkelte `surfaceSheet`-Kacheln, volle Auflösung erst bei Fokus/Lightbox), `decoding="async"` und `will-change: transform` nur für die aktive Kamera-Ebene.
- **GSAP ScrollTrigger & SvelteKit-Navigation**: `ScrollTrigger.pin` erzeugt Spacer-DOM; bei Client-Navigation zwischen `/work/[slug]`-Routen muss `gsap.context()` im Svelte-5-`$effect`-Cleanup sauber `revert()` aufrufen, sonst bleiben Pin-Höhen hängen.
- **Scroll-Distanz vs. Bildhöhe**: Extrem lange Seiten (BWG `9157 px`, RB Leipzig `8530 px`) dürfen den Scroll-Abschnitt nicht endlos strecken — Scroll-Strecke deckeln (z. B. max. 140–180 vh pro gepinnter Station) und die innere Übersetzungsgeschwindigkeit proportional anpassen.
- **Mobile & Reduced Motion**: Auf Touch-Geräten (`matchMedia('(pointer: coarse)')`) und bei `prefers-reduced-motion: reduce` das Scroll-Pinning komplett deaktivieren (CSS-Scroll-Snap-Streifen auf Mobile, statisches Split-Layout auf Desktop).
