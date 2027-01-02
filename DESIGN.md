# Design conventions

Calm, light and quiet. Large type, a lot of space, real depth, small precise movements. The code is the source of truth for values, this file explains the rules behind them.

## Tokens

- `src/styles/tokens.css` holds every colour, distance, radius, shadow, type size and duration. Components only use these variables. A raw value belongs to one single drawing, such as the crop of a picture.
- Colours are written in OKLCH. `--shade` and `--shine` are bare channels for shadows and light edges: `oklch(var(--shade) / 0.06)`.
- Every length is in `rem`, breakpoints included, so the whole page follows the text size of the browser. Only lines, outlines, shadows, blur, anything under 4 px and the drawn cats stay in `px`. Texts like this one name pixels at the normal text size of 16. Scripts that share a length with the style sheets multiply it by `getZoom()` (`env.ts`), components use `toRem()`.
- Distances: ten steps from 4 to 128 px at the normal text size. Use the names by purpose where there is one (`--gap-section`, `--gap-card`, `--pad-stage`).
- `node scripts/verify-guardrails.mjs` reports unknown variables and colours outside OKLCH.

## Layout

- The page is at most 1380 px wide with a margin of at least 5 %, on phones 24 px. Use `.wrap`.
- Cards lie 12 px apart. Rows of photos run to the edge of the window, everything else keeps to the page.
- Main pages open with one large sentence (`Sentence`), the important part in `<b>`. Blog posts open with a large headline.
- Breakpoints: 600 px for the full logo in the header (narrower windows show the mark), 790 px for phones, 1000 px for the project cards on the home page, 1180 px for the outline of a post, which becomes a bar when there is no room next to the text. The menu of the blog takes away a column at 1400 px and again at 1000 px. Design the largest window first.

## Surfaces

- `Sheet` sets a part of a page apart with a slightly darker grey and edges that look cut by hand, instead of lines. **At most one per page:** whoever scrolls through sees one dark part. It may hold several chapters, they are separated by space alone. The page starts and ends light. Used on `/about`.
- Everything you can press uses the global class `.raised`: hover lifts it by 2 px, pressing lays it flat. Its colour and shape never change, and it never turns dark.
- Every picture has the same corners (`--radius-image`): in posts, galleries, previews and the lightbox. Screenshots of websites are the exception: they stand in a browser window, and the window has the corners. Only very small ones take `--radius-small`, and windows, devices and prints keep the corners of the drawing.
- The lightbox is frosted glass: white at 84 % (`--color-milk`), the blurred page shimmers through. A strip of small pictures at the left leads to the others, camera values stand at the right in JetBrains Mono. The card with the camera values on a photo is made of thinner glass (`--color-frost`, `--blur-frost`), because a small surface needs less blur to look like glass, and set in the same font, smaller.
- The slideshow of a gallery (`Slideshow`, `slideshow.ts`) is the mat of Fieldbook: cream, a white cut, camera, lens and values below the photo. It stands apart from the lightbox and starts with a button next to the lenses, on phones next to "All photos", or with the key S. One photo at a time, never cropped. Its place comes from a system (`slide-places.ts`): three sizes, five stops per axis in the free room, the size changes with every photo, small and upright ones keep away from the edges. The name of the gallery decides, so every visit looks the same. Up to 790 px of width or 600 px of height every photo is as large as possible and in the middle.
- The controls of the slideshow stand in the margin, never on the photo, and only for three seconds at the start, while the mouse moves, after a tap or for the keyboard. The button with the seconds shows the progress: a light grey runs across it, nothing else on the screen moves.
- Every browser window has the same bar (`BrowserBar`): grey, the three dots in red, orange and green, the address right next to them. The parent only sets its height as `--bar`.
- The large window on a client project shows the first picture of the field Images in Craft, it scrolls but does not open. The wall below shows all pages in their order, the first one too, and opens them in the lightbox. The field Image is only the preview. Phone screens come from the field Images Mobile and stand in the same window, only narrow and 9:16 at most (the lightbox shows all of it), never in a drawn phone.
- Screenshots open in the lightbox inside such a window, phone screens in a narrow one in the middle. A whole page fills the width, starts with some space above and runs out at the bottom. The bar stays where it is and the page scrolls below it, like in a browser. Photos stay without a window.
- The facts of a client project and its colours stand on two cards next to each other, below the picture.
- The tiles on `/projects` show devices and windows that overlap and run out of the tile, never one device in the middle. Websites and plugins sit in a browser frame, zoomed in to one feature. Where the layers lie is data (`showcases.ts`). The devices stand still when someone points at a tile, only the tile itself lifts. The lens and the light meter of Sunny16 are drawn and belong together.
- The project cards on the home page share one grid: every website and plugin is an equally wide window in the browser frame, cut off only a little at the right. The places are data (`deck.ts` in `src/lib/data`).
- Cards, pictures, windows and app icons are squircles. What you press is round: icon buttons are circles, buttons with words and rows of controls are pills with full ends (`corner-shape: round` next to the `border-radius`). Large areas to press, like the neighbours of an entry or the cells of the blog menu, count as cards.
- `reset.css` sets `corner-shape` once for all elements, components only set a `border-radius`. Browsers without squircles get smaller round radii from the tokens. A radius inside a drawing is multiplied by `--corner-grow`. The three dots of a window and the camera of a phone are circles too.
- A shape close to the edge of another follows its corner: inner radius = outer radius − distance × `--corner-inset` (see `ExifCard`).
- Everything that leads on at the end of a page is a `Dock`: a white bar, and what belongs to it hangs below as a small label in JetBrains Mono. Page numbers (`Pagination`) and the neighbours of an entry (`EntryNav`) both use it.
- Icon buttons are circles, 44 px in size (`RoundButton`).
- The scrollbar of the page is slim, grey on paper, and always there for those who see scrollbars at all (`base.css`). The paper grows on short pages, so the footer always ends with the window.

## Colour

- Ink and greys carry the site. `--color-accent` is the neon red orange of the old site, unchanged. It has 3.6 : 1 on paper, less than the 4.5 : 1 small text should have, so it never carries meaning alone: bolder text, a hidden text or `aria-current` says the same.
- The career bar on `/about` is the one place with other colours: every company has its own (`career.ts`), and it only shows while the bar fills up and when someone points at a name or at a stop in the list. At rest the bar is one light grey with a little grain.
- The accent appears in two places only: the icon of the active item in an outline and the count of a page with something new. Strokes, lines and everything else stay black.

## Icons

- Things have our own icons (`drawn` in `Icon.astro`): a dark line of 1.5 px (`--color-icon`) and a very light grey shape behind it, a little out of place like a bad print.
- Controls have our own icons too (`controls`): the same light shape behind a line that takes the colour of the text. There is no icon library.
- Icons are small and stand next to words, here and there, not everywhere.

## Type

- Figtree is the voice of David, JetBrains Mono the voice of the machine. Mono is for code and for small values the site or a camera counts or measures itself: counts in the navigation, of tags, categories and pages, camera values, colour codes, the language of a code block, the label of a `Dock`, the note of the career bar. It is always small (14 px at most, code aside) and stands next to something larger, one kind of value per section. Never for headings, sentences, names on their own, buttons or dates in a text.
- Both are subset files in `src/assets/fonts`. The digits of JetBrains Mono are a file of their own, so a page that only shows counts does not load the rest.
- The active item of a navigation changes its colour. In the main navigation it is also one step bolder, with the room reserved in every item so nothing jumps, and it gets a felt-tip stroke (`Stroke.astro`): even width, blunt ends, a flat bow, no waves. One pull from left to right, never a double line. Every page has its own.
- Main pages carry a small count in the navigation. It takes the accent colour while something is younger than 30 days (`load-counts.ts`).
- On phones the pages wait behind the button "Menu" in a small card that hangs below it (a native popover). The open page is a dark pill, a light surface follows the pointer (`glide.ts`), as in the menu of the blog. No felt-tip stroke in there. While it is open the page rests behind milky glass (`--color-haze`, `--blur-haze`), logo and button stay sharp above it.
- The way on from anywhere on a page is `QuickMenu`: a 44 px circle at the bottom right with the menu icon, made of the dark material of an active item (`--fill-pill`, `--shadow-pill`). It slides in from below after 120 px of scrolling. It belongs to the paper: at the end of a page it stops above the footer, as far from the edge below as from the right one. Its menu hangs on it and opens downwards when there is no room above. The pages rise out of it one after the other, a little smaller than other controls, with the names on glass next to them. While it is open the page rests behind the same milky glass as behind the menu of the header, only the button stays sharp. Nothing of it is fixed to the window while it is closed, and nothing covers all of it (Chrome on iPhones paints over the page there).
- The menu of the blog (`BlogMenu`) shows categories as large cells and stays open there. On the page of a tag it shows the tags with five posts or more as small running words, closed at first.
- The headline of a category always has the same size. A long word runs out of the window at the right, without a scrollbar.
- There is one line for the whole site: 1 px in `--color-line`. It separates posts and stops, and it is the line of an outline and of the career list, where every move leaves it in a curve.
- An outline is one line from icon to icon, every item has one. The active item is bolder, its room is reserved, and only its icon takes the accent colour. Next to a post, outline and facts share one column as high as the window: the facts keep their place at the bottom, a long outline scrolls above them and follows the reader.
- Meta information is never larger than the title it belongs to.

## Code

- The colours are the variables `--code-*`. Code is light by default. A button in every block switches all of them from light to dark to auto, `localStorage` remembers it (`code-theme.ts`). Auto is dark from 8 in the evening to 7 in the morning, by the clock of the visitor. The icon shows what is chosen: sun, moon or clock. Phones have no button.

## Motion

- Movement is opt-in. By default the tokens for movement (`--time-slow`, `--time-medium`, `--travel`, `--lift`) are zero, `prefers-reduced-motion: no-preference` at the end of `tokens.css` switches them on. Scripts ask `motion` from `src/scripts/env.ts`. Build new movement on these, then the calm version comes for free.
- The calm version is slow and little, not dead: things still fade, rows of pictures run at 30 % of their speed, nothing travels, and logo and stroke simply stand there.
- `--ease` with 500 to 900 ms for movement, 200 ms for colour, 60 ms for pressing. Hover never moves the layout.
- `data-reveal` lets an element fade in when it scrolls into view, its pictures from Craft settle from 105 to 100 %. The site’s own pictures are crops inside devices and windows, they only fade. Nothing rises. What stands in the first window is never hidden, not even at its lower edge.
- Pictures from Craft (`Asset`) are a light grey area (`--color-blank`) until they have loaded, then gain contrast out of it (`pictures.ts`). Pictures in the first window (`isFirst`) load at once and are just there, no script touches them.
- Pages change the same way everywhere (`transitions.css`): the old page steps back to 97 % and fades, the new one comes forward from there, the header stands still (on iPhone and iPad it fades along, it could go missing there). `--time-leave` stays short, because people wait for it. Only two things travel on their own: the picture of a project into its page (`hero.ts`, only the one that belongs to the next page), and the menu of blog categories.
- The new page takes clicks from the start, also while it still comes in (`PageChange.astro`). Only the old page is captured, as a picture that fades out on top, the new one is the page itself. What stands still or travels in a page change needs `data-stand-in` besides its `view-transition-name`: an inert copy beside the body is captured, the real one lies below and takes the clicks.
- A link to the page that is already open leads to its top and does not load it again (`same-page.ts`).
- Pictures side by side in a post are equally high, their width follows their format (`toRows`). Nothing is cut off, and a single last one joins the row before it.
- Everything that opens (menu on phones, menu of the blog, outline of a post) does it the same simple way: it fades in and slides up by 8 px in 200 ms (`--closed`).
- The project cards on the home page follow the scrolling softly and run out after it stops (`deck-stack.ts`). Icon and name of a card move up into its narrow edge and shrink, everything else fades.
- On phones, tablets and in windows under 874 px of height people swipe through these cards instead (`deck-swipe.ts`): all are equally high, the next one comes from the right and covers the old one, which steps back and leaves an edge of 8 px. Two edges at most. Dots below lead to every card, with a mouse there is an arrow on both sides of them. In a flat window the cards shrink, so all of it fits. The browser does the swiping (`scroll-snap`, `position: sticky`), without a library. Up to 1000 px the text stands above the devices and the controls are gone, up to 600 px the devices are drawn larger (`phone` and `tileScale` in `deck.ts`).
- On the lower edge of the paper stand two small cats (`PaperCat`, `paper-cat.ts`), a light one and a grey one, 46 and 48 px wide, on every page but the 404 and those with the cat of the reading line. They wag their tails. When the reader stays at the end of the page each goes its own way (`paper-cat-acts.ts`): it walks over slowly, naps, washes, sits there seen from behind, and never does what the other one does. Now and then they meet, if they are near. They turn around as seldom as possible. On the way back both get up, a tap gives a cat something else to do. They have the width of the page but for the last 15 % on the right, on phones they end before the quick menu. In the calm version one lies and one sits, both still. All cats are the same drawing and turn the same way (`cat.ts`).
- In a blog post from 768 px on, the line above the text stays at the top of the window (`ReadingProgress`, `reading-cat.ts`). A ball of wool rolls along it and shows how far the reader is, a cat in the style of the icons runs after it, sits down when nobody scrolls and catches it at the end, in the only leap it makes. Back up, it bats the wool over its back and turns around, always close behind itself, however fast the page moves. Only ink and greys, the line itself is never coloured. The text fades out below the line. In the calm version the cat just sits at the left, narrow windows have the plain line.
- Rows of pictures: `Belt` (Embla) with one `BeltToggle` for all rows of a page. They pause under the pointer, with focus and outside the window. They always run, on any width: copies fill the row, hidden from keyboard and screen readers. Only the phone screens of a project rest in the middle when they fit. A running row has its own layer (`will-change`), otherwise the browser paints every card again in each frame.
- The career bar (`CareerBar`) fills up once from left to right while the months count along. Every part arrives in the colour of its company and cools down to grey. In the calm version it is just there.
- The logo jumps like a bad signal (`glitch.ts`): on the first page of a visit from the mark to "hellmann" to "david hellmann", under the pointer between the three.
- The 404 page: a browser window covers the large number at first, waits half a second and slides down in 1.3 s. Then the stroke crosses out the address and the mark in the number flickers once. In the calm version all of it is just there.
- The stroke in the navigation is drawn, not scaled: its mask is the middle line, which runs along in 220 ms.
- Pages stay usable without JavaScript. Controls that need it are hidden (`base.css`), and what they would open is open: `@media (scripting: none)` at the end of a module.

## CSS

- Global styles live in cascade layers (`tokens, reset, base, motion`). CSS Modules stay outside of them, so a component always wins without tricks.
- One module per component, class names say what something is. No `<style>` blocks, no utility classes.

## Check in the browser

Types and builds do not show whether a page looks right. For visual changes look at `/`, `/work`, `/projects`, `/blog`, `/photos`, `/about` and one page of each kind at 1728, 1000 and 390 px. Check cropping, focus, overflow and reduced motion, and say so when you did not.
