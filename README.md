# Mariem's Birthday Site

## How to open it
Double-click `index.html` — it runs straight in any browser, no server needed.

## Swapping in real photos of Mariem
The `images/` folder currently has 3 fun engineer/cat stickers (from your upload) used as
placeholder decorations. To swap in real photos of Mariem:

1. Drop her photos into the `images/` folder (square-ish crops work best for stickers).
2. In `index.html`, find the `<img src="images/...">` tags (there are 7, spread across
   Screens 1, 2, 3, and 4) and change the `src` to your new filename.
3. For the best "sticker" look, pre-crop each photo fairly tight around her — the white
   border + shadow in `style.css` (`.sticker img`) does the rest automatically.

## Using the real Starry Night painting as the background
Right now the background is a CSS/canvas recreation (swirls + stars + moon + cypress tree).
If you'd like to use the actual painting image instead:
1. Save a high-res copy of "The Starry Night" as `images/starry-night.jpg`.
2. In `style.css`, find `.sky` and add:
   `background-image: url('images/starry-night.jpg'); background-size: cover; background-position: center;`
   above the existing gradient line (keep the gradient as a fallback/overlay for text readability).

## Music
The birthday melody is generated live in-browser (Web Audio API) — an original cheerful
tune, not a copyrighted recording, so there's nothing to license or host. Tap 🔈/🔊 top-right
to mute/unmute. It starts automatically the moment the gift box is opened.

## Structure
- `index.html` — the 4 screens + markup
- `style.css` — all visual design (Starry Night sky, cards, stickers, gift box, cake)
- `script.js` — screen transitions, gift box interaction, confetti, star twinkle, music
- `images/` — sticker photos
