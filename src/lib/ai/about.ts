import type { AboutEntry } from "#lib/types/content.js";
import { cleanHtml, getLinks } from "#lib/content/blocks.js";
import { SITE_URL } from "#lib/data/site.js";
import { formatDate } from "#lib/utils/date.js";
import { frontmatter, join, linkMd } from "./helpers.js";

type Award = NonNullable<AboutEntry["awards"]>[number];
type Job = NonNullable<AboutEntry["curriculumVitae"]>[number];

export const renderAbout = (entry: AboutEntry): string => {
  const title = entry.customTitle?.trim() || entry.title?.trim() || "About";
  const description = entry.descriptionPlain?.trim();

  const fm = frontmatter({
    title,
    description,
    canonical: `${SITE_URL}/about`,
    section: "about"
  });

  const aboutMe = cleanHtml(entry.aboutMeRichText);
  const sliderI = renderSection(entry.sliderHeadingI, entry.sliderRichTextI);
  const sliderII = renderSection(entry.sliderHeadingII, entry.sliderRichTextII);
  const sliderIII = renderSection(entry.sliderHeadingIII, entry.sliderRichTextIII);

  // The third section is about the awards. Its older text only steps in when that one is empty.
  const awardsIntro = sliderIII || renderSection("Awards", entry.awardsRichText);
  const awards = renderAwards(entry.awards ?? []);
  const cv = renderCv(entry.curriculumVitae ?? []);

  return join([
    fm,
    `# ${title}`,
    description,
    aboutMe,
    sliderI,
    sliderII,
    awardsIntro || (awards && "## Awards"),
    awards,
    cv ? "## Curriculum Vitae" : null,
    cv
  ]);
};

const renderSection = (heading: string | null | undefined, richText: string | null | undefined): string => {
  const h = heading?.trim();
  if (!h && !richText?.trim()) return "";
  return join([h ? `## ${h}` : null, cleanHtml(richText)]);
};

/** The fields of a company, whatever kind of entry it is. */
const getCompany = (company: readonly ({ title?: string } | object | undefined)[] | null | undefined) => {
  const [entry] = company ?? [];
  return entry && "title" in entry ? entry.title : undefined;
};

const renderAwards = (awards: readonly Award[]): string =>
  awards
    .flatMap((award) => {
      if (!award || !("award" in award)) return [];
      const text = [award.award, getCompany(award.company), formatDate(award.date)].filter(Boolean).join(" — ");
      const [link] = getLinks(award.hyperLink);
      return text ? [link ? `- ${text} (${linkMd(link)})` : `- ${text}`] : [];
    })
    .join("\n");

const renderCv = (jobs: readonly Job[]): string =>
  jobs
    .flatMap((job) => {
      if (!job || !("position" in job)) return [];
      const text = [job.position, getCompany(job.company), job.location].filter(Boolean).join(" · ");
      const end = job.currentPosition ? "present" : formatDate(job.dateEnd, "monthYear");
      const time = [formatDate(job.dateStart, "monthYear"), end].filter(Boolean).join(" – ");
      return text ? [time ? `- **${text}** _(${time})_` : `- **${text}**`] : [];
    })
    .join("\n");
