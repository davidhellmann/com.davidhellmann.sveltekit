const DIGITS = ["〇", "一", "二", "三", "四", "五", "六", "七", "八", "九"] as const;
const UNITS = [
  [1000, "千"],
  [100, "百"],
  [10, "十"]
] as const;

/**
 * Japanese numeral for 0–9999 in the everyday form: 45 → 四十五, 100 → 百,
 * 2026 → 二千二十六 (a leading 一 is dropped before 十/百/千). Out of range or
 * non-integers fall back to the Latin digits.
 *
 * Every glyph used here must also appear in `src/lib/data/japanese.ts`
 * (`numerals`) so the subset font contains it.
 */
export const toKanjiNumber = (value: number): string => {
  if (!Number.isInteger(value) || value < 0 || value > 9999) return String(value);
  if (value === 0) return DIGITS[0];

  let rest = value;
  let out = "";
  for (const [size, glyph] of UNITS) {
    const count = Math.floor(rest / size);
    if (count > 0) out += (count > 1 ? DIGITS[count] : "") + glyph;
    rest %= size;
  }
  if (rest > 0) out += DIGITS[rest];
  return out;
};
