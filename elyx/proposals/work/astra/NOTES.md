# Die Projektfarben übernehmen die Seite

Bei RB Leipzig gibt die Schräge im Spielerprofil den Wechsel von Dunkelblau zu Rot vor. Beim Scrollen setzt sich diese Kante außerhalb des Bildes fort. Best Website Gallery übernimmt die ruhigen Flächen und das rechteckige Raster der Galerie. Geomanist, Bitter, die lila Navigation und der dunkle Abschluss verbinden beide Projekte mit Davids Portfolio.

## Aufbau und Auswahl

- **RB Leipzig** zeigt die Startseite im Laptop (01), die Aufgabe, Willi Orbans Profil (08), drei Handyansichten (27, 30, 31) und Davids Rolle. „View all 37 images“ öffnet die vollständige LightGallery in CMS-Reihenfolge. Erst dort werden die übrigen 32 Bilder benötigt.
- **Mobil** beginnt die Seite mit Bild 27. Auf eine feste Vorschau von 08 mit Link zum ganzen Bild folgen Bernardos Profil (31) und der Artikel (30) zum Wischen oder Weiterklicken. Die Handyansichten wechseln als Ganzes. Die untere Navigation bleibt am Fenster.
- **Best Website Gallery** kommt mit Startseite (01), offenem Menü (03) und einem Galerieeintrag (02) aus. Alle drei Originale lassen sich vergrößern. Die Jahreszahl 2008 bezieht sich auf den Start von MakeBetterWebsites, 2015 auf das gezeigte Projekt.
- **Eigene Überschriften** sind „Die Aufgabe“, „2008.“ und „In der Galerie.“. „ER BE EL!“ und „Ein Job für Team Online!“ stammen von David. Der gekürzte Aufgabensatz beginnt mit großem D. Die Punkte nach den Projektnamen gehören zur Gestaltung.

## Pflege in Craft

Farben, Texte, Metadaten, Links und Bildbestand bleiben erhalten. David ordnet den Farben Hintergrund, Schrift und Akzent zu und wählt für jeden Abschnitt Textauszug, Motiv, Alternativtext und Darstellung (Laptop, Fenster oder Handygruppe). Nur für eine bewegte Szene braucht es eine ganze Seite, den Endausschnitt und gegebenenfalls zwei Punkte auf der Farbgrenze. Ohne diese Angaben bleibt das Bild statisch.

## Umsetzung und Grenzen

Das Board zeigt den Start der Szene, darunter fünf Scrollpositionen und die ruhige Variante. In SvelteKit kann ein Sticky-Container mit einem lazy geladenen GSAP ScrollTrigger Bild und Farbfläche synchron verschieben. Bei 1.000 px Bildbreite wandern beide um bis zu 1.646 px. Nach Bilddekodierung und Größenwechsel neu messen. Die Beschriftungen beim Farbwechsel kontrastreich hinterlegen. Bei wenig Höhe, ohne JavaScript oder mit `prefers-reduced-motion` entfällt die Fixierung. Zwei feste Ausschnitte und das vergrößerbare Original bleiben zugänglich. Im Browser noch mit Tastatur, Zoom und schnellem Scrollen prüfen.
