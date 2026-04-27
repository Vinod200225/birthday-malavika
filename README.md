# For You, My Love 💖

A handcrafted, immersive birthday webpage — a slideshow of memories, a music player, animated cake, scrolling chapters, and a heartfelt note. No backend, just three files. Drop in your photos and song and it's ready.

---

## ✨ Quick Start (60 seconds)

1. **Drop your photos** into `assets/photos/` — name them `photo1.jpg`, `photo2.jpg`, ... `photo30.jpg`.
2. **Drop your song** into `assets/audio/` — name it `song.mp3`.
3. **Open `index.html`** in your browser.

That's it. The page works out of the box with sample content. Replace the samples with your own and everything updates automatically.

---

## 🚀 Running it locally

### Option 1: Just double-click `index.html`
Easiest. Works for everything except some browsers may block audio autoplay until you click the music button.

### Option 2: Local server (recommended for music)
Open a terminal in the `Birthday` folder and run **one** of these:

**Python (most likely already installed):**
```bash
python -m http.server 8000
```

**Node.js:**
```bash
npx serve
```

Then open `http://localhost:8000` in your browser.

---

## 📸 Adding & modifying photos

Open `script.js` and find the `SLIDES` array near the top. Each slide has 3 fields:

```javascript
{ file: 'photo1.jpg',  quote: '"Your quote here"',  caption: 'small italic line below' },
```

- **`file`** — the filename inside `assets/photos/` (e.g. `'beach-day.jpg'`)
- **`quote`** — the quote/message that appears over the photo
- **`caption`** — a small italic line under the quote (a date, a place, a memory)

You can have **as many slides as you want** — add or remove entries from the array. The slideshow, dots, and lightbox all rebuild themselves automatically.

**Two ways to add your photos:**

**Easy way (no code edit):** rename your photos to `photo1.jpg`, `photo2.jpg`, ... `photo30.jpg` and drop them in `assets/photos/`. The default quotes are already heartfelt and ready to go.

**Custom way:** keep your photos with their real names, and edit the `file` field for each entry in `SLIDES` to match your filenames. While you're there, personalize the `quote` and `caption` to fit each photo.

Supported formats: `.jpg`, `.jpeg`, `.png`, `.webp`, `.gif`.

> Tip: photos with a wider/landscape aspect ratio (16:10 or 16:9) look best. Portrait photos work too — they'll just have more cropping.

---

## 🎵 Adding & modifying audio

1. Drop your song file into `assets/audio/`.
2. Either:
   - **Easy:** name your file `song.mp3` (no code edit needed), OR
   - **Custom:** edit `AUDIO_FILE` in `script.js` (around line 65) to your filename, e.g.:
     ```javascript
     const AUDIO_FILE = 'our-song.mp3';
     ```

Supported formats: `.mp3`, `.m4a`, `.ogg`, `.wav`. MP3 is most universal.

The music auto-plays after she clicks "Begin Our Story" (browsers require a click before audio plays — that's why the gate exists). Volume defaults to `0.55` — change it in `script.js` (search for `bgMusic.volume`).

---

## ✏️ Modifying the words

Most of the heartfelt text lives in `index.html`. Search for these section comments to find what you want to change:

| Want to edit... | Look for in `index.html` |
|---|---|
| The opening tagline ("It took me 1095 days...") | `intro-pre` |
| Hero title / "To the soul who taught me..." | `hero-greeting` |
| The long love letter | `love-card-inner` |
| Slide quotes & captions | `SLIDES` array in `script.js` |
| The 6 reasons ("Your laugh", etc.) | `reasons-grid` |
| The 4-stage timeline (Year 1, 2, Pause, Year 3) | `timeline` |
| The 6 promises | `promises` |
| Final farewell | `final-section` |

Everything is plain text — open with any text editor (Notepad, VS Code, anything) and write what's true to you.

---

## 🎨 Changing colors

Open `styles.css` — the colors are defined at the very top in `:root`. Change these values to retheme the whole page:

```css
:root {
    --pink: #ff6b9d;          /* main pink */
    --pink-light: #ffc1d9;    /* soft pink */
    --pink-deep: #c2185b;     /* deep accent */
    --gold: #f3c969;          /* highlight gold */
    --purple: #9c5dd1;        /* accent purple */
    /* ... */
}
```

---

## ⚙️ Other tweaks

| Setting | Where | Default |
|---|---|---|
| Slideshow auto-advance speed | `script.js` → `SLIDE_INTERVAL` | `6000` (ms) |
| Music volume | `script.js` → `bgMusic.volume` | `0.55` |
| Number of floating background hearts | `script.js` → `initParticles` count | `25` (12 on mobile) |

---

## 🌐 Deploying to GitHub Pages

When you're ready to host it online:

1. Create a free GitHub account if you don't have one.
2. Create a new repository (e.g. `birthday-page`). Make it **public** (required for free Pages hosting).
3. From the `Birthday` folder, run:
   ```bash
   git init
   git add .
   git commit -m "For her"
   git branch -M main
   git remote add origin https://github.com/YOUR-USERNAME/birthday-page.git
   git push -u origin main
   ```
4. On GitHub, go to your repo → **Settings** → **Pages** (left sidebar).
5. Under "Build and deployment", set **Source** to `Deploy from a branch`, **Branch** to `main`, folder `/ (root)`. Save.
6. Wait ~1 minute. Your URL will appear at the top: `https://YOUR-USERNAME.github.io/birthday-page/`
7. Send her the link. 💖

> **Note:** GitHub repos are public unless you pay. Anyone with the URL can view it. If that matters, consider making the repo URL hard to guess (random name) or use a private host.

---

## 📁 Project structure

```
Birthday/
├── index.html       The page (text and structure)
├── styles.css       All visual styling and animations
├── script.js        Slideshow, music, photo config, interactivity
├── README.md        This file
└── assets/
    ├── photos/      Drop your 30 photos here
    └── audio/       Drop your song here
```

---

## 🎁 What's on the page

A 7-chapter scroll-driven experience:

1. **Intro gate** — starlit night, floating balloons, "Begin Our Story" button
2. **Chapter 1 — Hero** — animated big "Happy Birthday my love"
3. **Chapter 2 — A Quiet Promise** — the long, honest love letter
4. **Chapter 3 — A Thousand Days of You** — the photo slideshow with a quote per memory
5. **Chapter 4 — The Things I Love** — six reason cards
6. **Chapter 5 — Our Three Years** — timeline: Year 1, Year 2, The Pause, Year 3 (Coming Home)
7. **Chapter 6 — Make A Wish** — interactive cake; click each candle to blow them out
8. **Chapter 7 — My Promises To You** — six promises
9. **Final** — heartbeat farewell

Plus, throughout: floating hearts in the background, a music player widget, click-anywhere heart sparkles, scroll progress bar, and a confetti burst when you enter and when she blows out the candles.

---

## 💡 Troubleshooting

**The photos show "Add photoN.jpg to assets/photos/"**
→ The file isn't in the folder, or the filename doesn't match. Either rename your photo or edit the `file` field in the `SLIDES` array.

**The music doesn't play**
→ Browsers block autoplay until a click happens. The "Begin Our Story" button handles that. If music still won't play, click the music widget in the bottom-right.

**Music starts but stops on slide change / scroll**
→ It shouldn't, the audio is in the main element. If it does, refresh.

**Looks weird on phone**
→ Should be fully responsive. If something breaks, open in Chrome and try again — older browsers sometimes don't render gradients correctly.

---

Made with my whole heart. ✨
