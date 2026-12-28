// Genau die Angaben, die später in Craft stehen. Alles andere rechnet der Code aus.
// Links in Texten: [Wort](Adresse). `reihenfolge` ist die Reihenfolge der drei Projekte am Seitenende.
export const reihenfolge = ["rb-leipzig", "best-website-gallery", "stempelwiese"];

export const projekte = {
  "rb-leipzig": {
    titel: "RB Leipzig",
    farben: ["#ff0037", "#ffffff", "#03122d"],
    hauptfarbe: "#03122d",
    akzentfarbe: "#ff0037",
    kante: "schraeg",
    jahr: "2017",
    von: "Red Bull Creative",
    bereiche: "Design, Frontend Development, UX",
    link: "https://rbleipzig.com/",
    text: "Ein Projekt wo ich jetzt schon seit einiger Zeit darauf gewartet habe, dass es endlich online geht. Nun ist es passiert. Pünktlich zum Trainingsauftakt 2017.",
    bloecke: [
      {
        art: "satz",
        satz: "Fußball Fans sind schwierig. Sie mögen was sie kennen und neues ist nicht immer gern gesehen."
      },
      {
        art: "text",
        titel: "Irgendwann machte es klick",
        absaetze: [
          "Unserer Aufgabe war es den Look & Feel der alten Seite weiterzuentwickeln und nicht die Welt neu zu erfinden.",
          "Ein Job für Team Online! [Matthias](https://www.linkedin.com/in/matthias-mellitzer/), [Stefan](https://www.linkedin.com/in/stefanprosch/), [Roland](https://www.linkedin.com/in/roland-czybulinski/) und [Ich](https://www.linkedin.com/in/davidhellmann/) hatten ab jetzt lustige Monate vor uns. Anfangs hatten wir etwas Probleme um eine Richtung einzuschlagen."
        ]
      },
      {
        art: "vergleich",
        bilder: [
          { nr: 36, text: "Erster Entwurf" },
          { nr: 37, text: "Zweiter Entwurf" }
        ]
      },
      { art: "durchlauf", bilder: [7, 8] },
      { art: "handys", bilder: [29, 27, 31, 30, 35] },
      {
        art: "text",
        titel: "Alles in allem finde ich die Website sehr gelungen.",
        absaetze: [
          "Frontendseitig basiert das ganze Projekt auf einer früheren Version vom [Baukasten Boilerplate](http://baukasten.io/) was mich ziemlich freut. Neben dem Designpart war ich auch für das Grundgerüst im Frontend verantwortlich.",
          "Leider konnte ich das Projekt nicht mit bis zum Ende begleiten, da ich RBC September 2016 verlassen habe. Das Kommando im Frontend hat dann Stefan übernommen."
        ]
      }
    ]
  },

  "best-website-gallery": {
    titel: "Best Website Gallery",
    farben: ["#e6e6e6", "#ff2235", "#fafbfb", "#1a2633", "#17212c"],
    hauptfarbe: "#e6e6e6",
    akzentfarbe: "#17212c",
    kante: "gerade",
    jahr: "2015",
    von: "Side Project",
    bereiche: "Design, Frontend und Backend Development, UX, WordPress, Informations Architecture",
    link: "https://bestwebsite.gallery/",
    text: "MakeBetterWebsites ist eines meiner größten privaten Projekte, das nun mittlerweile schon seit 2008 online ist. Das Ganze basiert auf der Idee von [Jan](http://www.artworkisfun.de/), der eine Galerie [für Flyer](http://www.makebetterflyers.com/) startete.",
    bloecke: [
      { art: "durchlauf", bilder: [1, 2] },
      {
        art: "satz",
        satz: "Über die Jahre wurde MakeBetterWebsite zu einer der größten und qualitativ hochwertigsten Website-Galerien weltweit."
      }
    ]
  },

  stempelwiese: {
    titel: "Stempelwiese",
    farben: ["#d04d6d", "#faf9f2", "#fbb5b9", "#f7c1c2", "#a8d7d2", "#367c8d", "#e7e4d6", "#3d2f29"],
    hauptfarbe: "#fbb5b9",
    akzentfarbe: "#a8d7d2",
    kante: "zacken",
    jahr: "2011",
    von: "",
    bereiche: "Design, Frontend Development, UX",
    link: "https://stempelwiese.de/",
    text: "Die Stempelwiese sollte neu gemacht werden. Es sollte sehr weiblich werden und definitiv Rosa in der Farbgebung integriert werden.",
    bloecke: [
      {
        art: "satz",
        satz: "Ich würde sogar so weit gehen, dass es eine meiner besten Websites ist die ich gemacht habe."
      },
      { art: "durchlauf", bilder: [2, 4] }
    ]
  }
};
