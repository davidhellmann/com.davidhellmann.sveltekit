# Open points

What the new site still needs. Remove a point when it is done, add new ones as they come up.

## Content

- [ ] Role in three projects is missing: Auto Raum Zeit Salzburg, Red Bull World, Hospitality — Die Roten Bullen.
- [ ] Proofread the opening sentences and the alt texts. They were written from the pictures and the old texts.
- [ ] Alt texts for the pictures in galleries.
- [ ] "Informations Architecture" is a typo in Craft.
- [ ] Some posts contain `{entry:…}` links that Craft does not resolve.
- [ ] About twenty links between posts lead to old addresses like `/blog/gadgets/<slug>` and end in a 404, on the old site as well. One redirect to `/blog/<slug>` would repair them, or correct them in Craft.
- [ ] Photos by Vortex have white borders in the file itself.

## Content that should come from Craft

- [ ] Intro texts of Home and About. They are in the code now.
- [ ] Fields for client work: opening sentence, team, names of the screens.

## Pictures

- [ ] Colour logos of Fredmansky, Fork and nexum, if there are any. Only Dynatrace and Red Bull Creative have one in Craft, the others stay black under the pointer.
- [ ] More screenshots of Best Website Gallery. The project shows one page in several crops.

## Design

- [ ] Choose a menu for phones (`design/elyx/vorschlaege/mobile-menu.elyx`) and decide whether the controls get our own icons too (`control-icons.elyx`).

## Before going live

- [ ] Open the photo pages 5 to 8 with the live Craft. The local one answered with errors after many requests in a row.
- [ ] Create all AVIF sizes in Craft once (`imager-x/generate`). Craft makes missing ones while it answers, so the first visit of a page with many pictures can take minutes.
- [ ] Look at every kind of page with content from the live Craft, including `/legal-notice` and `/privacy-policy`.
- [ ] PageSpeed with the public address. In the lab all pages reach 95 or more, `/work` was measured before its thumbnails became smaller.
- [ ] nginx compresses `text/javascript` and `application/rss+xml`.
- [ ] Safari and Firefox. So far only Chromium has been checked.
- [ ] Scroll windows with a real wheel and trackpad.
- [ ] Server: Node 22.23.4 or newer, Astro needs it. `deploy.sh` stops with an older one.
- [ ] Deploy to `stage.davidhellmann.com` first, and set a Git tag on the last SvelteKit state of `main` before the merge.
- [ ] Merge the pull request of `feat/astro` and deploy, see [forge-node-deployment.md](forge-node-deployment.md). Not before the points above are done.

## Housekeeping

- [ ] `pnpm dev:demo` and `pnpm preview:demo` read the content of the old site and stop working when it goes. They need a few stored contents, or have to go as well.
- [ ] `.pi/alias-usage.txt` is left over from the old site. Keep or delete?
