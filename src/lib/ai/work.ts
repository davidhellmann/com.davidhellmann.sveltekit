import { cleanHtml, getLinks } from "#lib/content/blocks.js";
import { readWork } from "#lib/content/work.js";
import type { WorkSingleEntry } from "#lib/types/content.js";
import { toIsoDay } from "#lib/utils/date.js";
import { SITE_URL } from "#lib/data/site.js";
import { frontmatter, imageMd, linkMd, renderBlocks, join } from "./helpers.js";

export const renderWork = (entry: WorkSingleEntry): string => {
  const { client, agency, type: workType, areas: workAreas, ...facts } = readWork(entry);
  const title = facts.title || "Untitled";
  const description = entry.descriptionPlain?.trim();
  const [projectLink] = getLinks(entry.projectLink);

  const fm = frontmatter({
    title,
    description,
    date: toIsoDay(entry.postDate),
    client,
    agency,
    workType,
    workAreas,
    canonical: `${SITE_URL}/work/${entry.slug}`,
    section: "work"
  });

  const meta: string[] = [];
  if (client) meta.push(`**Client:** ${client}`);
  if (agency) meta.push(`**Agency:** ${agency}`);
  if (workType) meta.push(`**Type:** ${workType}`);
  if (workAreas.length) meta.push(`**Areas:** ${workAreas.join(", ")}`);
  if (projectLink) meta.push(`**Project:** ${linkMd(projectLink)}`);

  const projectDescription = cleanHtml(entry.projectDescription);
  const clientWords = cleanHtml(entry.clientWords);

  const hero = imageMd(entry.image?.[0]);
  const body = renderBlocks(entry.contentBuilderWork);

  return join([
    fm,
    `# ${title}`,
    description,
    meta.length ? meta.join("  \n") : null,
    projectDescription ? `## Project\n\n${projectDescription}` : null,
    clientWords ? `## In the client's words\n\n> ${clientWords}` : null,
    hero,
    body
  ]);
};
