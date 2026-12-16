# VOLIN website (volinv.com)

Arabic and English site for VOLIN engine oils, owned by شركة قمم البعد الجديد التجارية.
GitHub Pages serves the files in the root of `main`. The folder `_src` is the source and is never published.

## Change something

You need Node 20 or newer. There is nothing to install.

```
node _src/build.mjs                # writes all pages, the stylesheet, the script, sitemap and contact card
node --test _src/test/*.test.mjs   # checks facts, links, barcodes, matching rules and every page
```

Commit the source and the built files together. Do not edit the built `.html` files by hand: the next build replaces them.

| To change | Edit |
|---|---|
| Phone, address, registration numbers | `_src/data/company.mjs` |
| An oil: specification, fits, barcode | `_src/data/products.mjs` |
| Text of a page | `_src/pages/` |
| Menu names and shared words | `_src/data/ui.mjs` |
| Header, footer, quote window | `_src/lib/layout.mjs` |
| Colours, type, layout | `_src/styles/` |
| Oil finder rules | `_src/lib/match.mjs` |
| Browser behaviour | `_src/scripts/site.js` |

## Rules

- Publish only what is printed on the pack or written in an official document. The tests block some claims that are not confirmed.
- A specification that changes on the label must change in `products.mjs` on the same day.
- Update the date in `company.mjs` when the content changes. The privacy policy, the terms and the sitemap use it.
- Keep private files out of this repository. It is public, and so is everything in it.

## Film on the home page

The first screen plays the VOLIN ad. It starts by itself without sound, after the page has loaded, and pauses when it is off screen. It does not start by itself for visitors who ask for less motion or less data, or when an iPhone is in Low Power Mode; they see the first frame and a play button.

| File in `assets/media/` | What it is |
|---|---|
| `film.av1.mp4`, `film.hevc.mp4`, `film.h264.mp4` | The ad without its words, 1920 × 1080, silent, a 21.6 second loop |
| `film-sq.*.mp4` | The same loop cut square for phones |
| `ad.av1.mp4`, `ad.h264.mp4` | The full 25 second ad with its words and music, opened by the "watch with sound" button |

The browser plays the first file it supports, in the order listed in `FILM` in `_src/pages/home.mjs`. The words over the film are page text in the same file (`chapters`), timed by frame number. If the film is cut again, change those numbers with it. The still pictures are `assets/img/film-*`, `film-sq-*` and `ad-*`.

## Pictures

The bottle pictures come from the company's own photos. The oil, road, workshop and truck backgrounds were generated with AI and show no real place, vehicle or customer. The terms page says so.

Fonts: see `assets/fonts/LICENSES.txt`.
