import sizes from "#lib/data/images.json";

const files = import.meta.glob<string>("../../assets/images/*.avif", { eager: true, query: "?url", import: "default" });

export type PictureName = keyof typeof sizes;

export const isPicture = (name: string): name is PictureName => name in sizes;

const getUrl = (name: string, width: number) => files[`../../assets/images/${name}-${width}.avif`] ?? "";

/** A picture from src/assets/images with all its widths. scripts/build-images.mjs makes the files. */
export function getPicture(name: PictureName) {
  const { width, height, widths } = sizes[name];
  return {
    src: getUrl(name, widths.at(-1) ?? width),
    srcset: widths.map((item) => `${getUrl(name, item)} ${item}w`).join(", "),
    width,
    height
  };
}
