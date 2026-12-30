const TAIL = 9;

/**
 * Finds a column for every picture: always the shortest one. The last nine are spread so that all columns end almost
 * level. Ratios (height / width), the heights the columns already have and the gap are all given in column widths.
 */
export const toColumns = (ratios: readonly number[], start: readonly number[], gap = 0): number[] => {
  const heights = [...start];
  const columns = heights.length;
  const tail = Math.min(TAIL, ratios.length);
  const placed = ratios.slice(0, ratios.length - tail).map((ratio) => {
    const column = heights.indexOf(Math.min(...heights));
    heights[column] = (heights[column] ?? 0) + ratio + gap;
    return column;
  });
  const rest = ratios.slice(ratios.length - tail);

  let best: number[] = [];
  let smallest = Infinity;
  for (let plan = 0; plan < columns ** tail; plan++) {
    const ends = [...heights];
    const choice = rest.map((ratio, i) => {
      const column = Math.floor(plan / columns ** i) % columns;
      ends[column] = (ends[column] ?? 0) + ratio + gap;
      return column;
    });
    const difference = Math.max(...ends) - Math.min(...ends);
    if (difference < smallest - 0.001) [smallest, best] = [difference, choice];
  }
  return [...placed, ...best];
};
