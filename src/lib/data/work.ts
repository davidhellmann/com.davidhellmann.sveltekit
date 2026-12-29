/**
 * The small picture in the overview. The screenshot is laid out 620 px wide, `scale` shrinks it and `x`/`y` move the
 * interesting part into the frame. The second set is for the phone, where every picture has the same size.
 */
export interface WorkThumb {
  width: number;
  x: number;
  y: number;
  scale: number;
  phone: readonly [x: number, y: number, scale: number];
}

const fallback: WorkThumb = { width: 120, x: -107, y: -42, scale: 0.5371, phone: [-123, -45, 0.5371] };

const thumbs: Record<string, WorkThumb> = {
  "zahnarzt-wernitz": { width: 120, x: 0, y: -33, scale: 0.5371, phone: [-8, -33, 0.5371] },
  "rb-leipzig": { width: 150, x: -82, y: -42, scale: 0.5371, phone: [-113, -45, 0.5371] },
  "red-bull-world": { width: 88, x: -29, y: -23, scale: 0.4726, phone: [-29, -26, 0.4726] },
  "hospitality-die-roten-bullen": { width: 72, x: -54, y: -28, scale: 0.2903, phone: [-49.5, -33.5, 0.3016] },
  "auto-raum-zeit-salzburg": { width: 88, x: -203, y: -86, scale: 0.5371, phone: [-202, -84, 0.5371] },
  "home-on-earth": { width: 180, x: -99, y: -60, scale: 0.4839, phone: [-145, -63, 0.4839] },
  betterdoc: { width: 150, x: -52, y: -89, scale: 0.5371, phone: [-83, -92, 0.5371] },
  "deutsches-obst-und-gemuse": { width: 88, x: -103, y: -77, scale: 0.4726, phone: [-103, -80, 0.4726] },
  stempelwiese: { width: 72, x: -101, y: -10, scale: 0.2903, phone: [-98.3, -14.8, 0.3016] },
  fanatic: { width: 120, x: -107, y: -64, scale: 0.5371, phone: [-123, -67, 0.5371] },
  "initiative-ich-kann-was": { width: 180, x: -60, y: -18, scale: 0.4839, phone: [-106, -21, 0.4839] },
  millhaus: { width: 150, x: -92, y: -41, scale: 0.5371, phone: [-123, -44, 0.5371] },
  "concept-schwarzkopf": { width: 88, x: -88, y: -43, scale: 0.4726, phone: [-88, -46, 0.4726] },
  "best-website-gallery": { width: 72, x: -16, y: -40, scale: 0.2903, phone: [-12, -50, 0.3016] },
  "best-website-gallery-2026": { width: 150, x: -92, y: -35, scale: 0.5371, phone: [-61.5, -12.5, 0.34] }
};

export const getWorkThumb = (slug: string | null | undefined): WorkThumb => thumbs[slug ?? ""] ?? fallback;
