const WHITE = "#ffffff";
const BLACK = "#000000";
/** WCAG AA for body copy and for large type. */
const COPY = 4.5;
const LARGE = 3;

const isHex = (color: string | undefined): color is string => /^#[0-9a-f]{6}$/i.test(color ?? "");

const channels = (color: string) => [1, 3, 5].map((start) => Number.parseInt(color.slice(start, start + 2), 16));

function luminance(color: string): number {
  const [r, g, b] = channels(color).map((channel) => {
    const value = channel / 255;
    return value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

export function contrast(a: string, b: string): number {
  const ratio = (luminance(a) + 0.05) / (luminance(b) + 0.05);
  return Math.max(ratio, 1 / ratio);
}

const best = (colors: string[], score: (color: string) => number) =>
  colors.reduce((winner, color) => (score(color) > score(winner) ? color : winner));

const darken = (color: string) =>
  `#${channels(color)
    .map((channel) =>
      Math.round(channel * 0.9)
        .toString(16)
        .padStart(2, "0")
    )
    .join("")}`;

export type WorkPalette = ReturnType<typeof createWorkPalette>;

/** Derives every colour of a project page from the project colours in Craft plus its two main colours. */
export function createWorkPalette(projectColors: (string | undefined)[], primary: string, accent: string) {
  const colors = [...new Set([...projectColors.filter(isHex), primary, accent])];
  const darkest = best(colors, (color) => -luminance(color));
  const lightest = best(colors, luminance);

  const ink = (background: string, large = false) => {
    if (contrast(background, WHITE) >= (large ? LARGE : COPY)) return WHITE;
    return contrast(background, darkest) >= COPY ? darkest : BLACK;
  };

  const nav = [accent, darken(accent), ...colors].find((color) => contrast(color, WHITE) >= COPY);
  // The device has to stand out on both main surfaces.
  const device = best(colors, (color) => Math.min(contrast(color, primary), contrast(color, accent)));
  const deviceDots =
    [accent, primary, darkest].find((color) => color !== device && contrast(color, device) >= LARGE) ?? ink(device);

  /** Neighbouring rooms never share a colour, and body copy never sits on a punchy one. */
  const surfaces = (hasCopy: boolean[]) => {
    const cycle = [...new Set([primary, accent, lightest])];
    const result: string[] = [];
    for (const copy of hasCopy) {
      const previous = result.at(-1);
      const start = previous ? cycle.indexOf(previous) + 1 : 0;
      const order = [...cycle.slice(start), ...cycle.slice(0, start)];
      const readable = (color: string) => !copy || contrast(color, ink(color)) >= COPY;
      const punchy = (color: string) => contrast(color, WHITE) >= LARGE && contrast(color, WHITE) < COPY;
      result.push(
        order.find((color) => color !== previous && readable(color) && !(copy && punchy(color))) ?? previous ?? primary
      );
    }
    return result;
  };

  return {
    primary,
    accent,
    lightest,
    nav: { background: nav ?? BLACK, ink: WHITE },
    device,
    deviceDots,
    dot: contrast(accent, primary) >= LARGE ? accent : device,
    ink,
    surfaces,
    /** Device colour for rooms further down, where the default may not stand out. */
    deviceOn: (background: string) =>
      [primary, accent, device].find((color) => contrast(color, background) >= LARGE) ?? ink(background)
  };
}
