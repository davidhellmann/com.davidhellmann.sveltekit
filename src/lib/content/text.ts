/** The editor of Craft leaves non-breaking spaces around links. They glue words together until a line runs over the edge. */
export const freeSpaces = (html: string) => html.replace(/&nbsp;|\u00a0/g, " ");

/** Text without the space around it, or nothing at all. */
export const clean = (text: string | null | undefined) => text?.trim() || undefined;
