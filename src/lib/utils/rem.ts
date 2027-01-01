/** A length of the design in rem. It is given in pixels at the normal text size of 16. */
export const toRem = (pixels: number) => `${Number((pixels / 16).toFixed(4))}rem`;
