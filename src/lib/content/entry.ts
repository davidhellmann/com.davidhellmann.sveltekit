import { clean } from "./text.js";

/*
 * What every entry of Craft has in common, read in one place: its title, the names of related entries and its
 * neighbours. Content blocks, links and rich text are read in blocks.ts.
 */
type Titled = { title?: string | null; customTitle?: string | null };
type Maybe<T> = T | null | undefined;

/** The title of an entry. The field "Custom title" wins over the one from Craft. */
export const getTitle = ({ customTitle, title }: Titled): string => clean(customTitle) ?? clean(title) ?? "";

/** The names of related entries, like the topics of a post. */
export const getNames = (entries: Maybe<readonly Maybe<Titled>[]>): string[] =>
  (entries ?? []).flatMap((entry) => clean(entry?.title) ?? []);

/** The name of the first related entry. Many fields only take one, like the client of a project. */
export const getName = (entries: Parameters<typeof getNames>[0]): string | undefined => getNames(entries)[0];

export interface Neighbour {
  href: string;
  title: string;
  /** The small line below the title. */
  meta?: string;
}

/** What the way to the next entry says. Craft may answer with an empty item, then there is none. */
export const toNeighbour = <T extends object>(
  entry: Maybe<T>,
  read: (entry: Extract<T, { uri: unknown }>) => { title?: string; meta: readonly Maybe<string>[] }
): Neighbour | undefined => {
  if (!entry || !("uri" in entry) || !entry.uri) return undefined;
  const { title = getTitle(entry as Titled), meta } = read(entry as Extract<T, { uri: unknown }>);
  return { href: `/${entry.uri}`, title, meta: meta.filter(Boolean).join(" · ") };
};
