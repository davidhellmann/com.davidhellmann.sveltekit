# Offene Punkte

Was der neuen Seite noch fehlt. Erledigtes fliegt raus, Neues kommt dazu.

## Inhalte in Craft

- [ ] Bei drei Projekten fehlt deine Rolle: Auto Raum Zeit Salzburg, Red Bull World, Hospitality — Die Roten Bullen.
- [ ] Einleitungssätze und Alt-Texte gegenlesen. Sie sind aus den Bildern und den alten Texten entstanden.
- [ ] Alt-Texte für die Bilder in den Galerien.
- [ ] Tippfehler „Informations Architecture“ korrigieren.
- [ ] Einige Beiträge enthalten `{entry:…}`-Links, die Craft nicht auflöst.
- [ ] Rund zwanzig Links zwischen Beiträgen zeigen auf alte Adressen wie `/blog/gadgets/<slug>` und enden im 404, auch auf der alten Seite. Eine Weiterleitung kommt nicht, also nur in Craft korrigieren, wenn du magst.
- [ ] RB Leipzig: In der lokalen Testkopie fehlen zwei Bilder (`red-bull_die-roten-bullen-design-v1` und `-v2`). Prüfen, ob sie im Live-Craft da sind.
- [ ] Die Fotos von Vortex haben weiße Ränder in der Datei selbst.

## Neue Felder in Craft

- [ ] Einleitungstexte von Home und About. Sie stehen im Moment im Code.
- [ ] Kundenprojekte: Einleitungssatz, Team, Namen der Screens.

## Bilder

- [ ] Farbige Logos von Fredmansky, Fork und nexum, falls es welche gibt. Nur Dynatrace und Red Bull Creative haben eins, die anderen bleiben unter dem Mauszeiger schwarz.
- [ ] Mehr Screenshots von Best Website Gallery. Das Projekt zeigt eine Seite in mehreren Ausschnitten.

## Vor dem Livegang, in dieser Reihenfolge

- [ ] **Alle Bildgrößen einmal in Craft erzeugen (`imager-x/generate`).** Das ist der wichtigste Punkt: Craft rechnet fehlende Größen erst beim Aufruf, der erste Besuch einer Seite mit vielen Bildern kann sonst Minuten dauern.
- [ ] Server: Node 22.23.4 oder neuer (22.x). `deploy.sh` bricht mit einer älteren Version ab.
- [ ] nginx komprimiert `text/javascript` und `application/rss+xml`.
- [ ] Zuerst auf `stage.davidhellmann.com` deployen.
- [ ] Dort prüfen, mit den Inhalten aus dem Live-Craft:
  - [ ] jede Art von Seite, auch `/legal-notice`, `/privacy-policy` und die Galerien
  - [ ] die Fotoseiten 5 bis 8, das lokale Craft hat dort nach vielen Anfragen Fehler geliefert
  - [ ] Safari, Firefox und ein echtes Handy, bisher wurde nur in Chromium geprüft
  - [ ] Projektstapel und Scrollfenster mit echtem Mausrad und Trackpad
  - [ ] PageSpeed mit der öffentlichen Adresse
- [ ] Git-Tag auf den letzten SvelteKit-Stand von `main` setzen, damit du jederzeit zurück kannst.
- [ ] Pull Request von `feat/astro` mergen und deployen, siehe [forge-node-deployment.md](forge-node-deployment.md).

## Aufräumen

- [ ] `pnpm dev:demo` und `pnpm preview:demo` lesen die Inhalte der alten Seite und gehen nicht mehr, sobald sie weg ist. Sie brauchen dann ein paar gespeicherte Inhalte oder kommen weg.
- [ ] `.pi/alias-usage.txt` ist von der alten Seite übrig. Behalten oder löschen?
