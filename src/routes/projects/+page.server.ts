import type { PageServerLoad } from "./$types";
import { toProjects } from "#lib/data/projects.js";
import { getProjectsPage } from "#lib/graphql/cms-content.js";
import { setPublicCache } from "#lib/server/cache-headers.js";

export const load: PageServerLoad = async ({ locals, setHeaders }) => {
  setPublicCache(setHeaders);
  const { projectsEntry, projectEntries } = await getProjectsPage(locals.preview);
  return { projectsEntry, projects: toProjects(projectEntries) };
};
