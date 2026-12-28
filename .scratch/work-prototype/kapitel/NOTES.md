# Farbräume

**Einstieg.** Auf dem Desktop leuchtet die ausgewählte Seite auf und wächst aus dem Raster. Danach läuft sie bis zum letzten Pixel durch den Rahmen. Die Strecke für den Durchlauf ist auf 2,45 Fensterhöhen begrenzt. Bei Leipzig trifft die 7-%-Schräge den Fanshop, weil Bild und Fläche denselben Versatz haben. Der Schnittpunkt bei 84,5 % der Bildbreite ist eine Gestaltungsregel für schräge Kanten. Bei anderen Motiven passt er nicht zwangsläufig.

**Lesen.** Alle drei Originaltexte sind enthalten, ohne die externen Personen- und Verweislinks. In Leipzig stehen nur die beiden großen weißen Sätze auf Rot. Die längeren Absätze stehen linksbündig neben den Überschriften auf Weiß und Dunkelblau. Helle Schrift auf dem reinen Rot erreicht rund 3,95 zu 1. Für kleine Menüschrift wird der Hintergrund auf #e60032 abgedunkelt.

**Im Browser.** Am schlüssigsten wirkt der Übergang vom Fanshop in den roten Raum. Bei der langen Gallery läuft der Inhalt spürbar schneller. Zum Lesen einzelner Screens eignet sich das Album besser. Mobil folgen Bilderfläche und mitwandernder Rahmen aufeinander, die Handy-Reihe lässt sich seitlich verschieben. Bei reduzierter Bewegung oder ohne GSAP stehen die langen Seiten vollständig im Lesefluss. Die lokale Datenvorlage selbst braucht JavaScript.

**Grenzen.** Previous und Next verbinden die drei Projekte im Kreis. Home und Work springen zum Anfang und zum Album. Die übrigen Rubriken und Social-Media-Einträge zeigen nur die Gestaltung. Es gibt keine projektspezifischen Verzweigungen. Die Reihenfolge der Räume folgt dem Block-Array. Der Zoom aus der Bilderfläche setzt einen Durchlauf als ersten Block voraus.

**SvelteKit.** Daten und Bildmaße auf dem Server aus Craft lesen und die statische Ansicht direkt rendern. Die Vorschau und das Album teilen sich kleine Bilder. Hier laden höchstens drei davon parallel, weil der lokale Server bei vielen gleichzeitigen Anfragen Verbindungen zurückgesetzt hat. ScrollTrigger erst nach der Schriftmessung im Client laden, bei Routenwechsel alle Trigger und Observer entfernen und die Scrollwiederherstellung SvelteKit überlassen.
