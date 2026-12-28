/**
 * Turns the pictures in src/assets/originals into AVIF files in several widths, and notes their sizes in
 * src/lib/data/images.json. Run it after changing an original: pnpm images
 *
 * The site itself never resizes anything, neither while building nor while serving a page.
 */
import { mkdir, readdir, rm, writeFile } from "node:fs/promises";
import { parse } from "node:path";
import sharp from "sharp";

const source = new URL("../src/assets/originals/", import.meta.url);
const target = new URL("../src/assets/images/", import.meta.url);
const WIDTHS = [160, 320, 640, 960, 1440, 2200];

/** Parts of a picture that are used on their own. */
const CUTS = {
  "icon-best-website-gallery": {
    from: "best-website-gallery-home.png",
    area: { left: 90, top: 81, width: 94, height: 94 }
  }
};

await rm(target, { recursive: true, force: true });
await mkdir(target, { recursive: true });

const files = (await readdir(source)).filter((file) => /\.(png|jpe?g)$/.test(file)).sort();
const jobs = [
  ...files.map((file) => ({ name: parse(file).name, image: () => sharp(new URL(file, source).pathname) })),
  ...Object.entries(CUTS).map(([name, { from, area }]) => ({
    name,
    image: () => sharp(new URL(from, source).pathname).extract(area)
  }))
];

const sizes = await Promise.all(
  jobs.map(async ({ name, image }) => {
    const { data, info } = await image().png().toBuffer({ resolveWithObject: true });
    const { width, height } = info;
    const widths = [...WIDTHS.filter((candidate) => candidate < width * 0.85), Math.min(width, WIDTHS.at(-1))];
    await Promise.all(
      widths.map((size) =>
        sharp(data)
          .resize(size)
          .avif({ quality: 62, chromaSubsampling: "4:4:4" })
          .toFile(new URL(`${name}-${size}.avif`, target).pathname)
      )
    );
    return [name, { width, height, widths }];
  })
);

const file = new URL("../src/lib/data/images.json", import.meta.url);
await writeFile(file, `${JSON.stringify(Object.fromEntries(sizes), undefined, 2)}\n`);
console.log(`${sizes.length} pictures written`);
