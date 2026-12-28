/*
 * Runs the site with real content but without CMS access:
 *
 *   node scripts/demo-cms.mjs -- astro dev
 *
 * A small local server answers the GraphQL queries of this project. It reads the content from the public pages of
 * davidhellmann.com and keeps a copy in node_modules/.cache. It only works while the live site still runs on SvelteKit.
 */
import { spawn } from "node:child_process";
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { createServer } from "node:http";
import { delimiter, resolve } from "node:path";
import { unflatten } from "devalue";

const LIVE = "https://davidhellmann.com";
const CACHE = resolve("node_modules/.cache/demo-cms");
const PARALLEL = 4;
const PAGE_SIZE = { blog: 24, photos: 24, archive: 48 };

mkdirSync(CACHE, { recursive: true });

/* ---- Reading the live site ---- */

const waiting = [];
let running = 0;

const slot = async () => {
  if (running >= PARALLEL) await new Promise((next) => waiting.push(next));
  running += 1;
};

const free = () => {
  running -= 1;
  waiting.shift()?.();
};

const files = new Map();

const download = (path) => {
  if (!files.has(path)) files.set(path, load(path));
  return files.get(path);
};

const load = async (path) => {
  const file = resolve(CACHE, `${encodeURIComponent(path)}.txt`);
  try {
    return readFileSync(file, "utf8");
  } catch {
    /* not in the cache yet */
  }

  await slot();
  try {
    const response = await fetch(LIVE + path);
    if (!response.ok) return undefined;
    const text = await response.text();
    writeFileSync(file, text);
    return text;
  } finally {
    free();
  }
};

/** Data of a live page, the way its loader returned it. */
const page = async (path) => {
  const text = await download(`${path}/__data.json`);
  const node = text && JSON.parse(text).nodes?.findLast((item) => item?.type === "data");
  return node ? unflatten(node.data) : undefined;
};

/** Reads as many live pages as a window of entries needs. */
const slice = async (path, size, offset, limit) => {
  const first = Math.floor(offset / size);
  const last = Math.floor((offset + limit - 1) / size);
  const start = await page(path);
  if (!start) return { entries: [], entryCount: 0 };

  const numbers = Array.from({ length: Math.min(last, start.totalPages - 1) - first + 1 }, (_, i) => first + i);
  const pages = await Promise.all(numbers.map((n) => (n === 0 ? start : page(`${path}/${n + 1}`))));
  const entries = pages.flatMap((item) => item?.entries ?? []);
  return { ...start, entries: entries.slice(offset - first * size, offset - first * size + limit) };
};

const single = async (uri) => (await page(`/${uri}`))?.entry;

const withNeighbours = async (entry) => {
  if (!entry) return [];
  const [prev, next] = await Promise.all([entry.prev, entry.next].map((item) => item && single(item.uri)));
  return [{ ...entry, prev, next }];
};

const withPreview = async (card) => ({ ...card, ...(await blogPreview(card.uri)) });

const blogPreview = async (uri) => {
  const entry = await single(uri);
  const blocks = entry?.contentBuilder?.filter((block) => /block_images?_Entry/.test(block?.__typename)) ?? [];
  return { image: entry?.image, previewBlocks: blocks };
};

/* ---- One answer per query of src/lib/graphql/queries.ts ---- */

const allPosts = async () => (await slice("/blog", PAGE_SIZE.blog, 0, 1000)).entries;

const archive = async (path, key, { limit = 24, offset = 0 }) => {
  const data = await slice(path, PAGE_SIZE.archive, offset, limit);
  return {
    [`${key}Entries`]: data[`${key}Entry`] ? [data[`${key}Entry`]] : [],
    entries: await Promise.all(data.entries.map(withPreview)),
    entryCount: data.entryCount
  };
};

const answers = {
  GetHomePage: async () => {
    const [home, work, photos] = await Promise.all([page(""), page("/work"), page("/photos")]);
    return {
      homeEntries: [home.entry],
      blogEntries: home.blogEntries,
      workEntries: await Promise.all(work.workEntries.slice(0, 6).map((entry) => single(entry.uri))),
      photoEntries: photos.entries.slice(0, 12).map((entry) => ({ ...entry, image: entry.previewImages }))
    };
  },
  GetAboutEntry: async () => ({ entries: [(await page("/about"))?.entry] }),
  GetPageByUri: async ({ uri }) => {
    const entry = await single(uri[0]);
    if (entry?.__typename !== "page_contentBuilder_Entry") return { entries: [] };
    return { entries: [{ ...entry, pageBuilder: [{ contentBuilder: entry.contentBuilder }] }] };
  },
  GetBlogArchivePage: async ({ limit = 24, offset = 0 }) => {
    const { blogEntry, entries, entryCount } = await slice("/blog", PAGE_SIZE.blog, offset, limit);
    return { blogListEntries: [blogEntry], entries: await Promise.all(entries.map(withPreview)), entryCount };
  },
  GetBlogIndex: async () => ({ entries: await allPosts() }),
  GetBlogCategoryPage: ({ slug, ...window }) => archive(`/blog/c/${slug[0]}`, "category", window),
  GetBlogTopicPage: ({ slug, ...window }) => archive(`/blog/t/${slug[0]}`, "topic", window),
  GetBlogSingle: async ({ slug }) => ({ entries: await withNeighbours(await single(`blog/${slug[0]}`)) }),
  GetBlogFeed: async ({ limit = 20 }) => {
    const { entries } = await slice("/blog", PAGE_SIZE.blog, 0, limit);
    return { entries: await Promise.all(entries.map((entry) => single(entry.uri))) };
  },
  GetSectionCounts: async ({ since: [since] }) => {
    const [work, projects, blog, photos] = await Promise.all(["/work", "/projects", "/blog", "/photos"].map(page));
    const start = new Date(since.replace(">= ", ""));
    const recent = (entries = []) => entries.filter(({ postDate }) => new Date(postDate) >= start).length;
    return {
      work: work.workEntries.length,
      workNew: recent(work.workEntries),
      projectsNew: recent(projects.projects),
      blog: blog.entryCount,
      blogNew: recent(blog.entries),
      photos: photos.entryCount,
      photosNew: recent(photos.entries)
    };
  },
  GetWorkArchivePage: async () => {
    const { workEntry, workEntries } = await page("/work");
    return { workListEntries: [workEntry], entries: workEntries };
  },
  GetProjectsPage: async () => {
    const { projectsEntry, projects } = await page("/projects");
    const entries = projects.map(({ text, url, image, ...project }) => ({
      __typename: "page_projectSingle_Entry",
      ...project,
      descriptionPlain: text,
      hyperLink: [{ linkUrl: url }],
      image: [image]
    }));
    return { projectListEntries: [projectsEntry], entries };
  },
  GetWorkSingle: async ({ slug }) => ({ entries: await withNeighbours(await single(`work/${slug[0]}`)) }),
  GetPhotosArchivePage: async ({ limit = 24, offset = 0 }) => {
    const { photosEntry, entries, entryCount } = await slice("/photos", PAGE_SIZE.photos, offset, limit);
    return { photosListEntries: [photosEntry], entries, entryCount };
  },
  GetPhotoSingle: async ({ slug }) => ({ entries: await withNeighbours(await single(`photos/${slug[0]}`)) }),
  GetLlmsIndex: async ({ blogLimit = 12 }) => ({
    blogEntries: (await allPosts()).slice(0, blogLimit),
    workEntries: (await page("/work")).workEntries
  }),
  GetSeomatic: async () => {
    const names = ["robots.txt", "humans.txt", "ads.txt", "sitemaps-1-sitemap.xml", "sitemap.xsl"];
    const contents = await Promise.all(names.map((name) => download(`/${name}`)));
    return { seomatic: { frontendTemplates: names.map((filename, i) => ({ filename, contents: contents[i] })) } };
  }
};

const server = createServer(async (request, response) => {
  const chunks = [];
  for await (const chunk of request) chunks.push(chunk);

  let body;
  try {
    const { query, variables } = JSON.parse(Buffer.concat(chunks).toString());
    const name = query.match(/query\s+(\w+)/)?.[1];
    if (!answers[name]) throw new Error(`scripts/demo-cms.mjs has no answer for ${name}`);
    body = { data: await answers[name](variables ?? {}) };
  } catch (error) {
    console.error("[demo-cms]", error);
    body = { errors: [{ message: String(error) }] };
  }

  response.setHeader("Content-Type", "application/json");
  response.end(JSON.stringify(body));
});

const [command, ...args] = process.argv.slice(process.argv.indexOf("--") + 1);

server.listen(0, "127.0.0.1", () => {
  const child = spawn(command, args, {
    stdio: "inherit",
    env: {
      ...process.env,
      PATH: [resolve("node_modules/.bin"), process.env.PATH].join(delimiter),
      GQL_API_URL: `http://127.0.0.1:${server.address().port}`,
      GQL_API_TOKEN: "demo"
    }
  });
  for (const signal of ["SIGINT", "SIGTERM"]) process.once(signal, () => child.kill(signal));
  child.on("exit", (code) => process.exit(code ?? 0));
});
