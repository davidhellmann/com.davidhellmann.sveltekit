import { cleanHtml, getLinks } from "#lib/content/blocks.js";
import type { WorkSingleEntry } from "#lib/types/content.js";
import { toIsoDay } from "#lib/utils/date.js";
import { SITE_URL } from "#lib/data/site.js";
import { frontmatter, imageMd, linkMd, renderBlocks, join } from "./helpers.js";

export const renderWork = (entry: WorkSingleEntry): string => {
  const title = entry.customTitle?.trim() || entry.title?.trim() || "Untitled";
  const description = entry.descriptionPlain?.trim();
  const client = entry.client?.[0]?.title ?? null;
  const agency = entry.agency?.[0]?.title ?? null;
  const workType = entry.workType?.[0]?.title ?? null;
  const workAreas = (entry.workAreas ?? []).map((a) => a?.title).filter((t): t is string => Boolean(t));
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
