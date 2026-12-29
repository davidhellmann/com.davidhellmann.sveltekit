/**
 * Turns design/logo/favicon.svg into the icons for browsers and phones in static/. Run it after changing the
 * drawing: pnpm icons
 */
import { readFile, writeFile } from "node:fs/promises";
import sharp from "sharp";

const target = new URL("../static/", import.meta.url);
const rounded = await readFile(new URL("../design/logo/favicon.svg", import.meta.url), "utf8");
/** iOS and Android cut the corners themselves. */
const square = rounded.replace(/ rx="\d+"/g, "");

const toPng = (svg, size) => sharp(Buffer.from(svg), { density: 300 }).resize(size, size).png().toBuffer();

/** An ICO file is a short list of sizes and places, followed by the pictures. */
const toIco = (pictures) => {
  const head = Buffer.alloc(6 + pictures.length * 16);
  head.writeUInt16LE(1, 2);
  head.writeUInt16LE(pictures.length, 4);
  let offset = head.length;
  pictures.forEach(({ size, data }, index) => {
    const entry = 6 + index * 16;
    head.writeUInt8(size, entry);
    head.writeUInt8(size, entry + 1);
    head.writeUInt16LE(1, entry + 4);
    head.writeUInt16LE(32, entry + 6);
    head.writeUInt32LE(data.length, entry + 8);
    head.writeUInt32LE(offset, entry + 12);
    offset += data.length;
  });
  return Buffer.concat([head, ...pictures.map(({ data }) => data)]);
};

const small = await Promise.all([16, 32, 48].map(async (size) => ({ size, data: await toPng(rounded, size) })));
const files = {
  "favicon.svg": rounded,
  "favicon.ico": toIco(small),
  "apple-touch-icon.png": await toPng(square, 180),
  "android-chrome-192x192.png": await toPng(square, 192),
  "android-chrome-512x512.png": await toPng(square, 512)
};
await Promise.all(Object.entries(files).map(([name, data]) => writeFile(new URL(name, target), data)));
console.log(`${Object.keys(files).length} icons written`);
