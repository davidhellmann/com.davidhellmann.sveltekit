import { projects } from "./projects.js";
import { setupMotion } from "./motion.js";

const slugs = Object.keys(projects);
const requested = new URLSearchParams(location.search).get("projekt");
const slug = slugs.includes(requested) ? requested : slugs[0];
// Native restoration can run while the async template still has no height.
const scrollKey = "kapitel:" + slug;
const reload = performance.getEntriesByType("navigation")[0]?.type === "reload";
const savedY = reload ? Number(sessionStorage.getItem(scrollKey)) : 0;
window.addEventListener("pagehide", () => sessionStorage.setItem(scrollKey, String(scrollY)));
const project = projects[slug];
const { title, colors, primary, accent, blocks, edge, website, scope } = project;
const manifest = await fetch("../shared/images.json").then((response) => response.json());
const images = manifest[slug].map((image) => {
  const ratio = image.height / image.width;
  const kind = image.width <= 600 && ratio > 1 ? "phone" : ratio >= 1.2 ? "long" : "window";
  return { ...image, ratio, kind };
});
const selected =
  blocks.find((block) => block.type === "passage")?.images[0] ??
  images.find((image) => image.kind === "long")?.nr ??
  images[0].nr;

const white = "#ffffff";
const rgb = (color) =>
  color
    .slice(1)
    .match(/../g)
    .map((channel) => parseInt(channel, 16));
function luminance(color) {
  const [r, g, b] = rgb(color).map((channel) => {
    const c = channel / 255;
    return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}
function contrast(a, b) {
  const ratio = (luminance(a) + 0.05) / (luminance(b) + 0.05);
  return Math.max(ratio, 1 / ratio);
}
const best = (palette, score) => palette.reduce((a, b) => (score(b) > score(a) ? b : a));
const darkest = best(colors, (color) => -luminance(color));
const lightest = best(colors, luminance);
const darkAccent =
  "#" +
  rgb(accent)
    .map((n) =>
      Math.round(0.9 * n)
        .toString(16)
        .padStart(2, "0")
    )
    .join("");
const menu = [accent, darkAccent, ...colors].find((color) => contrast(color, white) >= 4.5) ?? "#5232ab";
const rim = best(colors, (color) => Math.min(contrast(color, primary), contrast(color, accent)));
const dot = menu === accent ? rim : contrast(accent, primary) >= 3 ? accent : menu;
const cycle = [...new Set([primary, accent, lightest])];
// Keep body copy off punchy accent colours, even when blocks move.
const backgrounds = [];
for (const block of blocks) {
  const prior = backgrounds.at(-1);
  const start = cycle.indexOf(prior) + 1;
  const order = cycle.slice(start).concat(cycle.slice(0, start));
  backgrounds.push(
    order.find((bg) => {
      const displayOnly = contrast(bg, white) >= 3 && contrast(bg, white) < 4.5;
      return bg !== prior && !(displayOnly && block.text?.length);
    }) ??
      prior ??
      primary
  );
}
const archive = backgrounds.at(-1) === lightest ? primary : lightest;
function ink(bg, large = false) {
  if (contrast(bg, white) >= (large ? 3 : 4.5)) return white;
  return contrast(bg, darkest) >= 4.5 ? darkest : "#000000";
}

document.title = title + " · Work · David Hellmann";
document.body.dataset.edge = edge;
for (const [key, color] of Object.entries({ primary, menu, dot, rim, ink: ink(primary) })) {
  document.body.style.setProperty("--" + key, color);
}

function picture(nr, size = "full", alt = "", loading = "lazy") {
  const { width, height, kind } = images.find((image) => image.nr === nr);
  const src = "../shared/img/" + slug + "/" + size + "/" + String(nr).padStart(2, "0") + ".webp";
  return `<img class="${kind}" ${size === "small" ? "data-src" : "src"}="${src}" width="${width}" height="${height}"
    alt="${alt}" loading="${loading}" decoding="async">`;
}

function field() {
  const others = images.filter((image) => image.nr !== selected);
  const dense = images.length > 9;
  const side = Math.floor(others.length / 2);
  return `<div class="field ${dense ? "mosaic" : "strip"}" style="--count:${images.length}" aria-hidden="true">
    <div class="slot">${picture(selected, "small")}</div>
    ${others.map(({ nr }, index) => `<div style="order:${index < side ? -1 : 1}">${picture(nr, "small")}</div>`).join("")}
  </div>`;
}

function passage(nr, opening) {
  const { ratio, kind } = images.find((image) => image.nr === nr);
  return `<div class="scene ${opening ? "opening" : ""}" data-ratio="${ratio}" data-kind="${kind}">
    <div class="stage">
      ${opening ? field() : ""}
      <div class="floor"></div>
      <div class="continuation" aria-hidden="true">${picture(nr, "small")}</div>
      <div class="focus">
        <div class="rim"></div>
        <div class="view">${picture(nr, "full", title + " – Ansicht " + nr, opening ? "eager" : "lazy")}</div>
      </div>
    </div>
  </div>`;
}

function room(block, index) {
  const { type, title, lead, text = [], images: numbers = [], captions = [] } = block;
  const bg = backgrounds[index];
  const next = backgrounds[index + 1] ?? archive;
  const large = !text.length && type === "statement";
  const border = ["comparison", "phones"].includes(type)
    ? ([primary, accent].find((c) => contrast(c, bg) >= 3) ?? ink(bg))
    : rim;
  const copy = `<div class="copy">
    ${title ? `<h2>${title}</h2>` : ""}
    ${lead ? `<p class="lead">${lead}</p>` : ""}
    ${text.map((p) => `<p>${p}</p>`).join("")}
  </div>`;
  const media = numbers
    .map(
      (nr, i) => `<figure>
    <div class="frame">${picture(nr, "full", project.title + " – " + (captions[i] ?? "Ansicht " + nr))}</div>
    ${captions[i] ? `<figcaption>${captions[i]}</figcaption>` : ""}
  </figure>`
    )
    .join("");
  const opening = index === 0 && type === "passage";
  return `<section class="room ${type} ${large ? "quote" : ""}"
      style="--bg:${bg};--next:${next};--border:${border};color:${ink(bg, large)}">
    ${
      type === "passage"
        ? passage(numbers[0], opening)
        : `
      ${copy}
      ${media ? `<div class="media">${media}</div>` : ""}
      ${next !== bg ? '<div class="edge"></div>' : ""}
    `
    }
  </section>`;
}

const columns = Math.min(7, images.length);
document.querySelector("main").innerHTML = `
  <div class="intro">
    <h1>${title}<span>.</span></h1>
    <div class="facts">
      <span>${project.year}<i>/</i>${project.agency ?? project.type}</span>
      <div class="scope">${scope}</div>
      <a href="${website}" target="_blank" rel="noreferrer">${new URL(website).hostname}</a>
    </div>
  </div>
  ${blocks[0]?.type !== "passage" ? field() : ""}
  ${blocks.map(room).join("")}
  <section id="album" style="background:${archive};color:${ink(archive)};--columns:${columns}">
    <h2>Alle ${images.length} Bilder</h2>
    <div class="grid">${images
      .map(
        ({ nr, kind }, i) =>
          `<button data-index="${i}" class="${kind}" aria-label="Bild ${nr} vergrößern">${picture(nr, "small")}</button>`
      )
      .join("")}</div>
  </section>`;
document.querySelector(".adjacent").innerHTML = [-1, 1]
  .map((step) => {
    const key = slugs[(slugs.indexOf(slug) + step + slugs.length) % slugs.length];
    return `<a href="?projekt=${key}"><b aria-hidden="true">${step < 0 ? "←" : "→"}</b>
    <span><small>${step < 0 ? "Previous" : "Next"}</small>${projects[key].title}</span></a>`;
  })
  .join("");

// The field and album share the same previews. Don't burst-load a whole archive.
const pending = [];
let active = 0;
function loadPreviews() {
  while (active < 3 && pending.length) {
    const image = pending.shift();
    active++;
    const done = () => {
      active--;
      loadPreviews();
    };
    image.addEventListener("load", done, { once: true });
    image.addEventListener("error", done, { once: true });
    image.loading = "eager";
    image.src = image.dataset.src;
  }
}
const previews = new IntersectionObserver(
  (entries) => {
    for (const { target, isIntersecting } of entries) {
      if (!isIntersecting) continue;
      previews.unobserve(target);
      pending.push(target);
    }
    loadPreviews();
  },
  { rootMargin: "400px" }
);
document.querySelectorAll("img[data-src]").forEach((image) => previews.observe(image));

const dialog = document.querySelector("dialog");
const detail = dialog.querySelector(".detail");
let current;
function show(index) {
  current = (index + images.length) % images.length;
  const nr = images[current].nr;
  dialog.querySelector("output").textContent = nr + " / " + images.length;
  detail.innerHTML = picture(nr, "full", title + " – Bild " + nr, "eager");
  detail.scrollTop = 0;
}
document.querySelector(".grid").addEventListener("click", (event) => {
  const button = event.target.closest("button");
  if (!button) return;
  show(Number(button.dataset.index));
  dialog.showModal();
});
dialog.addEventListener("click", (event) => {
  const button = event.target.closest("button");
  if (button?.dataset.step) show(current + Number(button.dataset.step));
  else if (button || event.target === dialog) dialog.close();
});
dialog.addEventListener("keydown", (event) => {
  if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
    event.preventDefault();
    show(current + (event.key === "ArrowLeft" ? -1 : 1));
  }
});

await document.fonts.ready;
const heading = document.querySelector("h1");
const units = heading.offsetWidth / parseFloat(getComputedStyle(heading).fontSize);
heading.style.setProperty("--units", units);
setupMotion();
if (savedY > 0) window.scrollTo(0, savedY);
