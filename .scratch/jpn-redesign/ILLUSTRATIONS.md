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

Done and wired in: items 1–10 (`tool-laptop` is now its own drawing, no longer a crop of `cover-desk`).
**Still needed: item 12** (`chapter-about`, About opener) — or item 11 instead, if a portrait drawing is preferred
over the photo. Item 13 is optional.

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
| 11 | `portrait-david.png`    | About opener (alternative to the photo) | **Attach the About portrait photo** (man seen from behind, black T-shirt, open-face motorcycle helmet with a bubble visor). Redraw exactly that pose as an ink drawing: head and shoulders from behind, helmet with visor, the T-shirt as solid black. Portrait 4:5.                                                          |
| 12 | `chapter-about.png`     | About opener (next to the text)       | A small still life on the floor against a white wall: an open-face motorcycle helmet with a bubble visor resting on a wooden stool, a road bike leaning on the wall behind it, a camera hanging from the handlebar by its strap, a coffee cup on the floor next to the stool. Landscape 3:2.                                     |
| 13 | `about-career.png`      | About · career list (optional)        | A tidy stack of old ID badges, lanyards and business cards next to a small potted plant, seen slightly from above. Landscape 3:2.                                                                                                                                                                                                  |

## Notes

- No Japanese or Latin lettering in the images (the site sets all text in real type; the Japanese font is subset).
- Keep the style consistent across all images: same line weight, same hatching density.
- If a result has a grey or textured background, regenerate it: white must be exactly white.
