# Offene Punkte

Was der neuen Seite noch fehlt. Erledigtes fliegt raus, Neues kommt dazu.

## Inhalte in Craft

- [ ] Neue Einleitungssätze für Home, About und Blog ins Feld „Description“ eintragen. Dort steht noch der Text der alten Seite. Was fett ist, wird dunkel.
  - Home: I’m David Hellmann. I live in Linz, Austria, and work at Dynatrace. These are the apps, websites and plugins I build on the side.
  - About: **Hello, I’m David!** Designer and developer in Linz, Austria, into bikes, cameras, keyboards and my two cats.
  - Blog: **Writing about** things I’m interested in: stories from my life, adventures with my bikes, gadgets, and so on.
- [ ] Alt-Texte von Zahnarzt Wernitz und Best Website Gallery gegenlesen. Sie sind aus den Bildern entstanden.
- [ ] Alt-Texte für die Bilder in den Galerien und für die Screenshots der übrigen Projekte.
- [ ] Alt-Texte für die Bilder auf About. Sie stehen im Moment im Code (`src/lib/data/about.ts`), das Feld in Craft gibt es schon.
- [ ] Alte Links nach der fertigen Liste korrigieren: [craft-korrekturen.md](craft-korrekturen.md). Eine Weiterleitung kommt nicht.
- [ ] Die Fotos im Beitrag über die Tastatur Vortex New 75 (März 2019) haben weiße Ränder in der Datei selbst. Beschnitten neu hochladen oder so lassen.

## Neue Felder in Craft

- [ ] Home: Die Überschrift „Designer. Developer. Cyclist.“ und der Abschnitt über David weiter unten stehen im Code, dafür gibt es kein Feld.

## Bilder

- [ ] Best Website Gallery auf der Projektseite zeigt eine Seite in mehreren Ausschnitten. Neue Screenshots der ganzen Seiten liegen in Craft und können sie ersetzen.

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
