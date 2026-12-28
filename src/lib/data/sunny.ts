/*
 * The rule Sunny16 is named after: in bright sun f/16 needs one over the film speed. With every stop the aperture opens,
 * the time halves. ISO 200, so f/16 asks for the closest usual time, 1/250 s.
 */
export const stops = [
  { aperture: "2.8", speed: "1/8000" },
  { aperture: "4", speed: "1/4000" },
  { aperture: "5.6", speed: "1/2000" },
  { aperture: "8", speed: "1/1000" },
  { aperture: "11", speed: "1/500" },
  { aperture: "16", speed: "1/250" },
  { aperture: "22", speed: "1/125" }
] as const;

export const SUNNY = 5;

/** Radius of the opening in the drawing. Every stop lets half of the light through, so the radius shrinks by √2. */
export const getOpening = (step: number) => Math.round(112 / Math.SQRT2 ** step);
export const describe = (step: number) => `f/${stops[step]?.aperture}, ${stops[step]?.speed} s`;
