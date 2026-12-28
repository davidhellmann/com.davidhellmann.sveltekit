// Lokaler Ersatz für das Craft-CMS, nur zum Ansehen. Antwortet auf die GraphQL-Abfragen der Site
// mit den öffentlichen Daten von davidhellmann.com, die `laden.sh` in `daten/` abgelegt hat.
// Start: node server.mjs, dann die Site mit GQL_API_URL=http://localhost:4710 GQL_API_TOKEN=lokal starten.
import { createServer } from "node:http";
import { readFileSync, existsSync } from "node:fs";

const ordner = new URL("./daten/", import.meta.url);

// SvelteKit liefert die Daten flach: Zahlen in Objekten und Listen sind Verweise auf Plätze im selben Array.
function lesen(name) {
  const datei = new URL(name + ".json", ordner);
  if (!existsSync(datei)) return {};
  const flach = JSON.parse(readFileSync(datei, "utf8")).nodes.filter((n) => n?.type === "data").at(-1).data;
  const auf = (i) => {
    if (i < 0) return null;
    const wert = flach[i];
    if (Array.isArray(wert)) return wert.map(auf);
    if (wert && typeof wert === "object") return Object.fromEntries(Object.entries(wert).map(([k, v]) => [k, auf(v)]));
    return wert;
  };
  return auf(0);
}
const liste = (wert) => (wert ? [wert] : []);

const antworten = {
  GetWorkSingle: ({ slug }, token) => {
    const { entry } = lesen("work_" + slug[0]);
    // Ein Token ändert den Titel, damit sich die Craft-Vorschau prüfen lässt.
    if (entry && token) entry.title += " Entwurf";
    return { entries: liste(entry) };
  },
  GetWorkArchivePage: () => {
    const { workEntry, workEntries = [] } = lesen("work");
    return { workListEntries: liste(workEntry), entries: workEntries };
  },
  GetPhotosArchivePage: () => {
    const { photosEntry, entries = [], entryCount = entries.length } = lesen("photos");
    return { photosListEntries: liste(photosEntry), entries, entryCount };
  }
};

createServer(async (anfrage, antwort) => {
  let text = "";
  for await (const teil of anfrage) text += teil;
  const { query = "", variables = {} } = text ? JSON.parse(text) : {};
  const name = query.match(/query (\w+)/)?.[1];
  const token = new URL(anfrage.url, "http://x").searchParams.get("token");
  const data = antworten[name]?.(variables, token);
  antwort.setHeader("Content-Type", "application/json");
  antwort.end(JSON.stringify(data ? { data } : { errors: [{ message: "Nicht im Ersatz: " + name }] }));
}).listen(4710, "127.0.0.1", () => console.log("CMS-Ersatz auf 4710"));
