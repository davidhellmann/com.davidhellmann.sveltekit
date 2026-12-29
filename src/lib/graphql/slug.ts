/**
 * Craft reads more than names in a slug: `*` stands for anything, `:notempty:` and `not` are commands. An address like
 * `/blog/*` would then show some entry, so only real slugs reach the CMS. Craft keeps at most 255 characters.
 */
const COMMANDS = new Set(["not", "and", "or"]);

export const isSlug = (value: string): boolean =>
  /^[\p{L}\p{M}\p{N}_-]{1,255}$/u.test(value) && !COMMANDS.has(value.toLowerCase());
