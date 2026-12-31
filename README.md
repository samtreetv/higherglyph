# ✦ HIGHERGLYPH

**Words in, glyph films out.** Type a few lines and get a little film made of letters from seventeen writing systems. It runs entirely in your browser: free, open, no accounts.

👉 **Open it:** the home page, then **✦ Open the studio** (`studio.html`).

## ✨ New in this update
| | |
|---|---|
| 🔤 **Glyph matter** | the default material is now letters from 17 scripts; anything in motion turns into odd symbols (※ ⁂ ⌘) and lands back as a letter |
| 🖨 **Silkscreen** | `silk` line: each ink is its own pass, the black screen goes last; dials for slip, twist, starve, flood, squeegee, black slip and boil |
| 🎨 **Picture modes** | `raw` true colour · `tone a,b,c,d` your own inks · `under` colour tiles behind letters · `mark px` near-photo · `grade -1` real halftone |
| 🔗 **Film in a link** | the score is squeezed into the link itself (~1–2 KB); whoever opens it watches the film, drawn fresh at any size |
| 📦 **Tiny export** | AV1 when the browser can (else H.264), about 1 MB a minute at 1080p; MP4s now export at the film's own steps (up to 2× faster) |
| 🔲 **Stepped sparkle** | twinkle, rain, snow and grain change a few times a second; ~15–35% smaller H.264 files |
| 🐛 **Fixed** | a page's `hold` (e.g. `page 4 hold twinkle`) now reaches everything on the page |

## Also inside
🎬 22 transitions · 🌅 sky machine (any words → 12 rotary dials → a sky) · 🌗 variable density · 🎞 layers, parallax and sliding backgrounds · 📚 461 icons · 12 materials

## Files
- `index.html` · the landing page · `studio.html` · the whole studio in one file
- `scores.zip` · example `.score` files: drop one on the studio to play it
- `*.gif`, `*.jpg` · gallery

## A silkscreen in five lines
```
film paper #fafaf8 mark glyph pitch .03 floor off
page 4 hold still
  silk reg .05 twist 1.5 starve .3 flood .3 key .02 boil 1
  + image:heartsq size 1.6 tone #ff8fc8,#ffe14d,#3b82ff,#111111
```

Credits and licences: see `LICENSES.md`.


## ◎ Home (index.html)
`field.html` is a side branch of the interface: stage landing, logo menu, binder tabs, vending machine, B1-RD and AX-OL, undo with a visible cache, and PiP tools (wavecut, chromatic playground). The studio (`studio.html`) is unchanged.

## ✶ Dingbat dictionary (dingbats.html)
Type words ("kid shooting basketball", "bar graph") and the page draws matching symbols in glyphs, from 7,980 open symbols. Four mark shelves switch the symbols that fill each shape. Demo film: `glyph-story.mp4`.

## 🚪 The ride (index.html, also ride.html)
You start as an orb. The plus inside it becomes four glass paths on a round hill of cherry trees, and one of them is the road. Six doors stand along it: **call · make · sing · play · read · grow**. Ride through a door and its places stand around you. In front of each place are the same three arches: **READ** (what it is and the one idea it teaches), **SHARE** (its link), **OWN** (its code). Forward is where the morning is: one trip round the road is one day.

- Phone: push up to go, touch a door, pull down to leave.
- Laptop: arrow keys, Enter to go in, Escape to leave, 1 to 6 fold the land.
- Touch a cherry tree and its six flowers are the six doors. Pick one and you fly there.
- What you can touch is made of glyphs. The ground is smooth, so what is alive stands out.
- One file, no account, no build step. It keeps one small note on your own device: which doors you have been through.

The meadow comes from BIRDSONG, the terraces from Treescape, the blue glass and the oil colours from TREEKID. The home page before this one lives on at `orb.html`.

## 🌈 Rainbow poly light (poly.html)
Type a word and move your pointer: each letter is a bevelled, faceted surface whose facets take a rainbow colour from the way they face and a glow from the light. Looks: smooth, poly facets, iridescent; cream or dark ground. Film: `rainbow-poly.mp4`.


**Site map:** `index.html` is the ride. `orb.html` is the orb that opens any file. `field.html` is the HIGHERGLYPH interface (stage, binders, vending, B1-RD, AX-OL, touch mode, draw with words). The original landing with gallery and credits is now `about.html`.
