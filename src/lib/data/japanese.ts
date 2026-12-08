/**
 * Every Japanese string the site renders lives here.
 *
 * The Dela Gothic One web font is subset to exactly the characters in this
 * file (see `scripts/subset-jp-font.mjs`). Adding a string anywhere else, or
 * adding one here without re-running the subset script, falls back to the
 * system font for the missing glyphs.
 *
 * Japanese labels are decorative: always pair them with an English label for
 * screen readers (`lang="ja"` + `aria-hidden` on the decorative copy, or a
 * visually hidden translation).
 */
export const jp = {
  /** seisaku no tabi nikki — "a travel diary of making" (cover banner) */
  title: "制作の旅日記",
  /** seisaku no tabi — short form for running heads */
  titleShort: "制作の旅",
  /** Deibiddo Heruman */
  name: "デイビッド・ヘルマン",
  /** He — single-glyph monogram for the seal */
  monogram: "ヘ",
  /** mokuji — table of contents */
  contents: "目次",
  /** ryotei — itinerary */
  itinerary: "旅程",
  /** sakuhin — works */
  work: "作品",
  /** nikki — diary (blog) */
  blog: "日記",
  /** shashin — photographs */
  photos: "写真",
  /** jiko shōkai — self-introduction (about) */
  about: "自己紹介",
  /** dōgu — tools ("basic ingredients") */
  tools: "道具",
  /** zairyō — ingredients / materials (tech stack on a project) */
  ingredients: "材料",
  /** kōtei — process / steps */
  process: "工程",
  /** keireki — career / CV */
  career: "経歴",
  /** renraku — contact */
  contact: "連絡",
  /** saishin — latest */
  latest: "最新",
  /** kiroku — record / archive */
  archive: "記録",
  /** bunrui — category */
  category: "分類",
  /** fuda — tag / label */
  tag: "札",
  /** tsugi — next */
  next: "次",
  /** mae — previous */
  prev: "前",
  /** maigo — lost (404) */
  lost: "迷子",
  /** owari — the end (footer) */
  end: "終",
  /** konnichiwa — hello */
  hello: "こんにちは",
  /** teshigoto — handwork / craft */
  craft: "手仕事",
  /** dezain — design */
  design: "デザイン",
  /** kōdo — code */
  code: "コード",
  /** nan'ido — difficulty */
  difficulty: "難易度",
  /** irainushi — client */
  client: "依頼主",
  /** yakuwari — role */
  role: "役割",
  /** nen — year */
  year: "年",
  /** ichiran — overview / list */
  overview: "一覧",
  /** shashin-shū — photo collection */
  photoSet: "写真集",
  /** hon — book; also used as a generic "reading" mark */
  reading: "読",
  /** omake — bonus / extra */
  extra: "おまけ"
} as const;

export type JapaneseKey = keyof typeof jp;
