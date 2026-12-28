import sizes from "#lib/data/images.json";

const files = import.meta.glob<string>("../../assets/images/*.avif", { eager: true, query: "?url", import: "default" });

export type PictureName = keyof typeof sizes;

const getUrl = (name: string, width: number) => files[`../../assets/images/${name}-${width}.avif`] ?? "";

/** A picture from src/assets/images with all its widths. scripts/build-images.mjs makes the files. */
export function getPicture(name: string) {
  const size = sizes[name as PictureName];
  if (!size) throw new Error(`There is no picture "${name}" in src/assets/images`);
  const { width, height, widths } = size;
  return {
    src: getUrl(name, widths.at(-1) ?? width),
    srcset: widths.map((item) => `${getUrl(name, item)} ${item}w`).join(", "),
    width,
    height
  };
}
