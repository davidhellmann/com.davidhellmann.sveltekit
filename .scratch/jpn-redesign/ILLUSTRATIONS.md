# Illustration brief for Antigravity (image generation)

Context: David Hellmann's portfolio is being redesigned as a printed "travel diary" — black ink on white paper,
brush-lettered caps, vertical black kanji banners. The illustrations should look like a reportage sketchbook:
black fine-liner ink drawings with cross-hatching. They are placed on white, butter-yellow (#FCF3C8) and cream
pages with `mix-blend-mode: multiply`, so **a pure white background is essential**.

## Shared style block (prepend to every prompt)

> Black ink fine-liner illustration, hand-drawn reportage sketchbook style. Confident, slightly uneven line weight,
> cross-hatching and stippling for shadows, solid black for the darkest areas. Pure white background (#FFFFFF),
> no paper texture, no grey wash, no gradients, no frame, no signature, no watermark, no lettering unless the prompt
> asks for it. Monochrome black ink only, except where a flat accent colour is explicitly named. Plenty of empty
> white space around the subject so it can be cut out. High resolution, crisp lines.

## Status

Done: `cover-desk.png` and `tool-coffee.png` (generated); `tool-laptop`, `tool-keyboard`, `tool-camera` and
`tool-notebook` were cut out of `cover-desk.png`, so they match it exactly. **Still needed: items 7–10**
(`chapter-work`, `chapter-blog`, `chapter-photos`, `lost-traveller`); item 11 is optional.

## Deliverables

Save every image as PNG (≥ 2400 px on the long edge) into
`.scratch/jpn-redesign/illustrations/` using the file names below. The orchestrator optimises and wires them in.

| #  | File                    | Where it goes                         | Prompt (after the style block)                                                                                                                                                                                                                                                                                                       |
| -- | ----------------------- | ------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1  | `cover-desk.png`        | Home cover collage                    | A designer-developer's desk seen slightly from above at an angle: open laptop with lines of code, a mechanical keyboard, a mirrorless camera with a strap, an open sketchbook with page wireframes, a fineliner, a cup of coffee, a small plant, sticky notes, a desk lamp. Dense, detailed, lively composition, portrait format 4:5. |
| 2  | `tool-laptop.png`       | About · Basic tools ❶                 | A single open laptop, three-quarter view, code on screen as scribbled lines, isolated object, square format.                                                                                                                                                                                                                       |
| 3  | `tool-keyboard.png`     | About · Basic tools ❷                 | A single mechanical keyboard with a coiled cable, three-quarter view, isolated object, landscape 3:2.                                                                                                                                                                                                                              |
| 4  | `tool-camera.png`       | About · Basic tools ❸                 | A single mirrorless camera with a prime lens and a fabric strap, three-quarter view, isolated object, square.                                                                                                                                                                                                                     |
| 5  | `tool-notebook.png`     | About · Basic tools ❹                 | An open spiral sketchbook with small layout sketches and a fineliner pen lying on it, isolated, square.                                                                                                                                                                                                                           |
| 6  | `tool-coffee.png`       | About · Basic tools ❺                 | A ceramic coffee cup on a saucer with gentle steam, isolated object, square.                                                                                                                                                                                                                                                       |
| 7  | `chapter-work.png`      | Work index opener                     | A small craftsman's workbench seen from the front: pinned paper sketches, rulers, a cutting mat, paint pots, a laptop leaning on the wall, tools hanging on a pegboard. Landscape 3:2.                                                                                                                                              |
| 8  | `chapter-blog.png`      | Blog index opener                     | A cosy corner-shop front at night like a tiny standing bar / reading kiosk: awning, hanging paper lantern (blank, no lettering), stacks of notebooks and magazines in the window, a stool outside. Landscape 3:2.                                                                                                                  |
| 9  | `chapter-photos.png`    | Photos index opener                   | An open camera bag seen from above with two lenses, film canisters, a lens cloth, SD cards, a small notebook. Landscape 3:2.                                                                                                                                                                                                       |
| 10 | `lost-traveller.png`    | 404 page                              | A traveller seen from behind with a backpack, holding a large unfolded paper map, standing at a fork in a narrow street with signposts (signs blank). Portrait 4:5.                                                                                                                                                               |
| 11 | `portrait-david.png`    | About cover (optional)                | **Only with a reference photo of David** (attach one): a loose ink portrait, head and shoulders, three-quarter view, friendly expression. Portrait 4:5. Skip this item if no reference photo is attached.                                                                                                                         |

## Notes

- No Japanese or Latin lettering in the images (the site sets all text in real type; the Japanese font is subset).
- Keep the style consistent across all images: same line weight, same hatching density.
- If a result has a grey or textured background, regenerate it: white must be exactly white.
