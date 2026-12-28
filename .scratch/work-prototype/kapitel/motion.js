const clamp = (n) => Math.min(1, Math.max(0, n));
const ease = (t) => t * t * (3 - 2 * t);
const shift = (y) => "translate3d(0," + y + "px,0)";

export function setupMotion() {
  const narrow = matchMedia("(max-width: 760px), (max-height: 520px)");
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  const scenes = [...document.querySelectorAll(".scene")];
  const header = document.querySelector("header");
  const portrait = document.querySelector(".portrait");
  const scope = document.querySelector(".scope");
  const field = document.querySelector(".field");
  const triggers = [];
  const enabled = window.gsap && window.ScrollTrigger;
  if (enabled) gsap.registerPlugin(ScrollTrigger);

  function layout() {
    triggers.splice(0).forEach((trigger) => trigger.kill());
    const mobile = narrow.matches;
    const animate = Boolean(enabled && !reduced.matches);
    document.body.classList.toggle("motion", animate);
    document.body.classList.toggle("pinned", animate && !mobile);
    const parent = mobile ? document.querySelector("main") : header;
    if (portrait.parentElement !== parent) parent.prepend(portrait);
    if (mobile) {
      const opening = document.querySelector(".opening");
      if (opening && field.parentElement !== opening) opening.prepend(field);
      field.after(scope);
    } else {
      const stage = document.querySelector(".opening .stage");
      if (stage && field.parentElement !== stage) stage.prepend(field);
      document.querySelector(".facts a").before(scope);
    }
    if (mobile && !animate) scope.after(header);
    else if (header.parentElement !== document.body) document.body.prepend(header);
    for (const scene of scenes) {
      scene.classList.toggle("running", animate);
      scene
        .querySelectorAll(".focus,.rim,.view,.view img,.continuation,.continuation img,.floor,.field,.slot")
        .forEach((el) => {
          el.style.removeProperty("transform");
          el.style.removeProperty("opacity");
          el.style.removeProperty("clip-path");
          el.style.removeProperty("height");
        });
      if (animate) triggers.push(createScene(scene, mobile));
    }
    if (animate) ScrollTrigger.refresh();
  }
  let frame;
  function resize() {
    cancelAnimationFrame(frame);
    frame = requestAnimationFrame(layout);
  }
  reduced.addEventListener("change", layout);
  window.addEventListener("resize", resize);
  window.addEventListener("pageshow", resize);
  layout();
}

function createScene(scene, mobile) {
  const get = (selector) => scene.querySelector(selector);
  const stage = get(".stage");
  const focus = get(".focus");
  const rim = get(".rim");
  const sheet = get(".view img");
  const shade = get(".continuation");
  const copy = get(".continuation img");
  const floor = get(".floor");
  const field = get(".field");
  const slot = get(".slot");
  const viewport = document.documentElement.clientHeight;
  const screen = stage.clientWidth;
  const nav = document.querySelector("header nav").getBoundingClientRect();
  const ratio = Number(scene.dataset.ratio);
  const width = mobile
    ? Math.min(screen * 0.88, viewport * 0.94)
    : Math.min((viewport - nav.bottom - 128) / 0.575, 1120, screen * 0.695);
  const height = width * Math.min(0.575, ratio);
  const y = mobile ? viewport * 0.16 : Math.max(nav.bottom + 27, viewport * 0.505 - height / 2);
  const distance = Math.max(0, width * ratio - height);
  const zoom = field && !mobile ? viewport * 0.95 : 0;
  const travel = zoom + Math.min(viewport * 2.45, Math.max(viewport * 0.86, distance));
  for (const [name, value] of Object.entries({ width, height, y, travel })) {
    scene.style.setProperty("--" + name, value + "px");
  }
  const scale = slot ? slot.offsetWidth / width : 1;
  const offset = slot ? field.offsetTop + slot.offsetTop - y : 0;
  const extra = slot ? slot.offsetHeight / scale - height : 0;
  const bottom = stage.offsetHeight;
  const view = get(".view");
  // Crop the top of the original sheet to the tile, then to the frame.
  view.style.height = mobile ? "" : height + Math.max(0, extra) + "px";
  focus.style.height = height + "px";
  const slope = document.body.dataset.edge === "slope";
  const cut = parseFloat(getComputedStyle(floor, "::before").height);
  const start = zoom / travel;
  function draw(progress) {
    const approach = start ? clamp(progress / start) : 1;
    const light = ease(clamp(approach * 4));
    const grow = ease(clamp((approach - 0.2) / 0.8));
    const through = clamp((progress - start) / (1 - start));
    if (field && !mobile) {
      field.style.opacity = 1 - ease(clamp(grow * 1.5));
      focus.style.opacity = 0.47 + 0.53 * light;
      focus.style.transform = shift(offset * (1 - grow)) + " scale(" + (scale + (1 - scale) * grow) + ")";
      view.style.clipPath = "inset(0 0 " + (Math.max(0, extra) - extra * (1 - grow)) + "px 0 round 4px)";
      rim.style.opacity = ease(clamp((grow - 0.72) / 0.28));
    }
    const position = distance * through;
    sheet.style.transform = shift(-position);
    copy.style.transform = shift(y - position);
    shade.style.opacity = 0.25 * ease(clamp((grow - 0.7) / 0.3));

    // The projected diagonal crosses the middle of the sheet at 84.5% of its width.
    const line = slope && distance > height ? y + 0.845 * width + cut / 2 - position : bottom * (1.05 - 1.15 * through);
    floor.style.transform = shift(Math.max(0, line + (1 - grow) * bottom));
  }
  return ScrollTrigger.create({
    trigger: mobile ? focus : scene,
    start: mobile ? "top 80%" : "top top",
    end: mobile ? "bottom 14%" : "bottom bottom",
    onUpdate: (self) => draw(self.progress),
    onRefresh: (self) => draw(self.progress)
  });
}
