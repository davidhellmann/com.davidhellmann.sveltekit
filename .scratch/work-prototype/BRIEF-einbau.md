# Work-Detailseite in die echte Site einbauen

## Ziel

Die Projektseiten unter `/work/[slug]` bekommen das neue Design aus dem Prototyp **Farbräume** (`kapitel/`), dazu die **Handy-Szene der Bühne** (`buehne/`). Zuerst drei Projekte: `rb-leipzig`, `best-website-gallery`, `stempelwiese`. Alle anderen sehen aus wie heute. Die Übersicht `/work` bleibt unverändert.

Prototypen im Browser: `http://localhost:4700/{kapitel,buehne}/?projekt=<slug>`. Antwortet der Server nicht mehr, darfst du ihn aus `.scratch/work-prototype` neu starten. Lies außerdem beide `NOTES.md` und `BRIEF.md` (Abschnitte Verhalten und Gestaltung gelten weiter, außer hier steht etwas anderes).

## Davids Rückmeldung zum Prototyp

1. Die Scroll-Animationen findet er schön. Sie bleiben.
2. Oben im Header ist zu wenig Platz zur Navigation. Der Einstieg braucht deutlich mehr Luft unter der Navigation, und auch feststehende Geräte dürfen ihr beim Scrollen nicht zu nahe kommen. In allen Szenen prüfen, auch bei 1280 × 720.
3. Der nackte Farbrahmen wirkt befremdlich. Er will wieder ein **abstraktes Gerät, das man erkennt**, zum Beispiel ein Browserbalken mit drei Punkten. Weiterhin flach, kein 3D, keine Kameras, Tasten oder Spiegelungen.
4. Die vorhandene eigene Lightbox verwenden, nicht den Dialog aus dem Prototyp.
5. Er ist noch nicht zu 100 % überzeugt. Die Richtung stimmt, Feinschliff ist also ausdrücklich erwünscht.

Aus meiner Durchsicht: Durchläufe zeigen einen guten Ausschnitt statt der ganzen langen Seite, sonst enden sie auf Footern oder rasen. Richtwert: Der Inhalt läuft höchstens etwa doppelt so schnell wie der Scroll.

## Geräte

- **Desktop-Bilder:** schmaler Balken mit drei Punkten über dem Bild, runde Ecken, in den Projektfarben. `LightboxWork.svelte` hat so einen Balken schon, daran anlehnen und nicht zwei Varianten pflegen.
- **Handy-Bilder:** eine ebenso flache, erkennbare Form (deutlich rundere Ecken, gleichmäßiger Rand). Die Bilder sind nur 375 px breit, also nicht groß aufziehen.
- `media/Device.svelte` gehört zur neuen Projects-Seite und hat Schatten. Prüfe, ob sich eine gemeinsame Basis lohnt, aber verändere das Aussehen von `/projects` nicht.
- Hover verschiebt nie das Layout.

## Daten und CMS

Das Aussehen hängt am Projekt, nicht an der URL. Die Craft-Felder gibt es noch nicht, David legt sie danach an. Deshalb:

- Eine Übergangsdatei nach dem Muster von `src/lib/data/projects.ts`, pro Slug genau mit den Angaben, die später aus Craft kommen: Hauptfarbe, Akzentfarbe, Kante (gerade, schräg, Zacken) und die Blöcke (Durchlauf, Satz, Vergleich, Handy-Reihe). Eine einzige Funktion liefert sie. Beim Umstieg wird nur diese ersetzt.
- Alles, was es in Craft schon gibt (Titel, Kunde, Jahr, `colors`, Bilder, Prev/Next, SEO), kommt aus der vorhandenen Abfrage. Bilder in der Übergangsdatei über etwas Stabiles ansprechen, nicht über ihre Position. Fehlt ein Bild, fällt der Block weg, ohne dass die Seite bricht.
- Prüfe, woher die Texte heute kommen, und dupliziere nur, was wirklich nicht aus Craft kommt.
- Projekt ohne Angaben: heutige Seite, unverändert, mit lila Navigation.
- Die Navigation bekommt ihre Farbe über die Seitendaten, serverseitig gerendert (kein Aufblitzen), und wechselt beim Navigieren sauber zurück. `/photos` bleibt, wie es ist. Der Footer muss zur letzten Fläche passen.

## Technik

- `AGENTS.md` und `DESIGN.md` gelten, inklusive Styles in Layern und vorhandener Tokens.
- GSAP erst im Client nachladen, beim Verlassen der Seite alles aufräumen (Trigger, Observer). Ohne JavaScript und bei reduzierter Bewegung ist die Seite vollständig lesbar.
- Bilder über `Image.svelte` mit passenden `sizes`, Maße immer angeben.
- `/work/[slug].md`, SEO, View Transitions und die Live-Preview aus Craft müssen weiter funktionieren.
- Im Arbeitsverzeichnis liegen uncommittete Änderungen der Projects-Seite (`Main.svelte`, `verify-guardrails.mjs`, `Device.svelte`, `projects.ts`, `routes/projects/`). Darauf aufbauen, nichts davon zurücksetzen.

## Zugriff aufs CMS

`.env`-Dateien sind gesperrt: nicht lesen und nicht umgehen. Für die Ansicht im Browser kannst du einen kleinen lokalen Ersatz für das CMS bauen, mit den öffentlichen Daten von davidhellmann.com (etwa `/work/<slug>/__data.json`) und selbst gewählten Platzhaltern als Umgebungsvariablen. Er liegt in `.scratch/work-prototype/cms-ersatz/`, nicht in `src/`. Klappt das nicht, sag es klar, statt es zu überspielen.

## Prüfen

- Laufend `pnpm verify:quick`, am Ende `pnpm verify`. In der Sandbox kann der pnpm-Store klemmen, dann die Schritte einzeln über `node_modules/.bin` ausführen. Tests für die Datenfunktion und die Auswahl alte oder neue Seite ergänzen.
- Im Browser (T3 `preview_*`): alle drei Projekte bei 1440 × 900 und 390 × 844, RB Leipzig auch bei 1280 × 720. Dazu ein Projekt im alten Design, `/work` und `/photos` als Gegenprobe.
- Vorwärts, rückwärts, Neuladen mitten auf der Seite, Wechsel zwischen altem und neuem Projekt über Prev/Next, Lightbox öffnen und schließen, reduzierte Bewegung, Konsole ohne Fehler.
- Lange Befehle knapp halten und Unabhängiges parallel ausführen.

## Grenzen

Nichts committen, pushen, veröffentlichen oder installieren. Keine Änderungen in `elyx/` und an den beiden Prototypen.

## Abgabe

Auf Deutsch, kurz:

- was gebaut ist und was vom Prototyp abweicht,
- was wirklich geprüft wurde und was nicht,
- eine Tabelle der Craft-Felder zum Anlegen (Name, Handle, Feldtyp, Werte, wo),
- Pfade zu Screenshots: Einstieg, Durchlauf und Handy-Szene von RB Leipzig, je einer der beiden anderen Projekte, einmal mobil.
