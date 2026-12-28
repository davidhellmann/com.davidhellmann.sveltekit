/** The editor of Craft leaves non-breaking spaces around links. They glue words together until a line runs over the edge. */
export const freeSpaces = (html: string) => html.replace(/&nbsp;|\u00a0/g, " ");
