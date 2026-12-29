# Offene Punkte

Was der neuen Seite noch fehlt. Erledigtes fliegt raus, Neues kommt dazu.

## Inhalte in Craft

- [ ] Alt-Texte der Screenshots in den Projekten gegenlesen. Sie sind aus den Bildern entstanden.
- [ ] Alt-Texte für die Bilder in den Foto-Galerien. Nicht dringend.
- [ ] 763 von 784 Seiten haben keine Beschreibung für Suchmaschinen, auf der alten Seite war das genauso. Entscheiden, ob sie aus dem Text entstehen soll.

## Bilder

- [ ] Vier Fredmansky-Projekte liegen als Entwurf in Craft: FH Gesundheitsberufe OÖ, Rotax Aircraft Engines, Riepl Rechtsanwaltskanzlei, Bistum Passau. Startdatum, Aufgaben und Texte prüfen, dann veröffentlichen. Danach für `/work` den Bildausschnitt in `src/lib/data/work.ts` ergänzen.

## Vor dem Livegang, in dieser Reihenfolge

- [ ] nginx komprimiert auch JavaScript, RSS und Markdown. Der Block steht in [forge-node-deployment.md](forge-node-deployment.md#nginx), für Stage und Produktion.
- [ ] Zuerst auf `stage.davidhellmann.com` deployen.
- [ ] Dort prüfen, mit den Inhalten aus dem Live-Craft:
  - [ ] jede Art von Seite, auch `/legal-notice`, `/privacy-policy` und die Galerien
  - [ ] die Fotoseiten 5 bis 8, das lokale Craft hat dort nach vielen Anfragen Fehler geliefert
  - [ ] Safari, Firefox und ein echtes Handy, bisher wurde nur in Chromium geprüft
  - [ ] Projektstapel und Scrollfenster mit echtem Mausrad und Trackpad
  - [ ] PageSpeed mit der öffentlichen Adresse
  - [ ] SEO und LLM noch einmal stichprobenartig, auch Weiterleitungen von Adressen mit `/` am Ende. Lokal war am 29. Dezember 2026 auf allen 784 Seiten der Sitemap alles gleich.
- [ ] Pull Request von `feat/astro` mergen und deployen, siehe [forge-node-deployment.md](forge-node-deployment.md).

## Aufräumen

- [ ] `pnpm dev:demo` und `pnpm preview:demo` lesen die Inhalte der alten Seite und gehen nicht mehr, sobald sie weg ist. Sie brauchen dann ein paar gespeicherte Inhalte oder kommen weg.
- [ ] `docs/nginx-link-headers.conf` stammt aus der Zeit mit statischen Markdown-Dateien. Auf dem Node-Server würde der Block 404 auslösen. Löschen?
- [ ] `.pi/alias-usage.txt` ist von der alten Seite übrig. Behalten oder löschen?
