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

## 🚪 The land (index.html, also ride.html)
You are an orb with a plus in it. Press it and you are standing in a round garden of cherry trees. Six doors stand around the hill: **call · make · play · read · sing · grow**. Each one leads to its own country with its own ground and its own hour of the day. Seen from space, the whole land is the logo.

| do this | and |
|---|---|
| ⬆️ **W A S D**, arrow keys, or push up | go, steer, slow. the road carries you |
| 🕊 **E** or space (phone: push further) | up. let go and you stay right there. **S** comes down |
| 🎚 scroll over the land | nudge your height, a hair at a time |
| 💨 **Q**, shift, or one more finger | turbo. shift twice, supersonic. three times, super turbo. **then Q, light speed** |
| ✍️ **return**, or any free letter | write in the land. **shift return** rides to the nearest door |
| 🎨 **tab** / **shift tab** | next colour / next style, for a word or a cube. while you write, up and down turn the style's dial |
| 🍎 **`** or the *emoji* button | turns "apple eyes" into 🍎👀, and back |
| 🧊 write **jack**, then **shift return** | a saved word becomes its video, in a cube. again, and it is gone. save your own: a name, a space, a YouTube link, shift return |
| 🏷 tap **H** with something open | its title hangs on the horizon. on a scroll, the line you are reading. short text you paste hangs there too |
| 📜 the little scroll beside a wiki page, or **shift R** | reads it as a scroll you drive along |
| 🌕 **shift N** | change the sky: moonlit, or the land's own hours |
| 📷 camera in your orb | touch your orb, press *take me out*, or escape |
| 🌅 hold **H**, click a word or picture | hang it on the horizon |
| 🔎 hold **R**, click a word | search with it. click empty land to just browse |
| 🌍 hold **M** | see it all from space, then touch a place to fly there |
| ℹ️ **I**, or *info* (on a phone, hold a finger still) | every key on one screen. again, or just go, and it closes. hold **/** works too |

Touching things never moves you. They open where they stand.

### 🔎 Seventeen shelves
Write a word, touch it, pick **find**. Or touch a door and pick **more**. What comes back stands around you as a wall of pictures. None of these ask for an account or a key.

| shelf | from |
|---|---|
| films, books, games | [Internet Archive](https://archive.org). The games run right there |
| videos | [PeerTube](https://joinpeertube.org), through Sepia Search |
| youtube | all of it, and its channels (write `@name`). YouTube does not let a page search it, so your words go to [Piped](https://github.com/TeamPiped/Piped) or [Invidious](https://invidious.io), open source and run by volunteers. The films play from YouTube. If they are all asleep you get the TREEKID list and 21 channels. Paste any link and it plays |
| classical | real recordings that are free, from Wikimedia Commons |
| music | [netlabel records](https://archive.org/details/netlabels) and [Jamendo](https://www.jamendo.com), through Openverse |
| radio | live stations, from [Radio Browser](https://www.radio-browser.info) |
| sounds | Internet Archive and [Freesound](https://freesound.org), through Openverse |
| birds, nature | [iNaturalist](https://www.inaturalist.org), with calls from [Wikimedia Commons](https://commons.wikimedia.org) |
| wiki | [Wikipedia](https://www.wikipedia.org) |
| art | [Art Institute of Chicago](https://www.artic.edu) |
| photos, space | Wikimedia Commons and [Openverse](https://openverse.org) |
| 3D | [Poly Haven](https://polyhaven.com), all CC0. Touch one and it grows out of dots |
| mine | every project of samtreetv that has a page. New ones show up by themselves |

Write a web address (like `apple.com`) and **time** shows it in every year it was alive, from the Wayback Machine.

### 🔊 The land hears
Play a song, a station or a bird and it rides with you. Low sounds roll outward over the ground as rose light, the middle as blue, the high as white, and every pitch has its place in the crown around the orb. Escape stops it, or **quiet** in your orb.

- Works belong to the people who made them. Names and licences show with each one.
- One file, no build step. It keeps two small notes on your own device: which doors you have been through, and a YouTube key if you gave it one.

The meadow comes from BIRDSONG, the terraces from Treescape, the blue glass and the oil colours from TREEKID. The home page before this one lives on at `orb.html`.

## 🌈 Rainbow poly light (poly.html)
Type a word and move your pointer: each letter is a bevelled, faceted surface whose facets take a rainbow colour from the way they face and a glow from the light. Looks: smooth, poly facets, iridescent; cream or dark ground. Film: `rainbow-poly.mp4`.


**Site map:** `index.html` is the land. `orb.html` is the orb that opens any file. `field.html` is the HIGHERGLYPH interface (stage, binders, vending, B1-RD, AX-OL, touch mode, draw with words). The original landing with gallery and credits is now `about.html`.

Emoji words: [emojilib](https://github.com/muan/emojilib) (MIT), packed into the page.

`ride.html` is the land as it was on December 31, 2026, kept as a spare.
