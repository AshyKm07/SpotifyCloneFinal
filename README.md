# Spotify Lite — Static Clone

A simple, responsive Spotify-like UI built with **HTML + CSS + JavaScript**. Includes a functional bottom player (play/pause, next/prev, seek, repeat, shuffle, volume) using a bundled sample audio tone (no external assets).

> Educational project. Not affiliated with Spotify.

## Features
- Responsive sidebar + main content + sticky player layout
- Home, Search, Library views (client-side)
- Cards grid, quick rows, chips
- Simple playlists (client-side)
- Functional audio controls with a tiny bundled WAV
- No frameworks; 100% static — perfect for Vercel

## Project Structure
```
.
├── index.html
├── styles.css
├── script.js
└── assets/
    └── tone.wav
```

## Run locally
Just open `index.html` in a browser. For best results, serve locally:
```bash
# any static server
python3 -m http.server 5173
# then visit http://localhost:5173
```

## Deploy to Vercel
1. Create a new GitHub repo and push these files, or drag-and-drop the folder in the Vercel dashboard.
2. In Vercel, click **New Project** → import the repo/folder.
3. **Framework Preset:** set to **Other** (or **Static**).
4. **Build Command:** leave empty (none).  
   **Output Directory:** `/` (root) — since this is a static site.
5. Deploy. That’s it!

### CLI (optional)
```bash
npm i -g vercel
vercel login
vercel deploy --prod
```
When prompted for build command/output, choose **No build** and **Root as output**.

## Customize
- Edit `tracks` in `script.js` to add more songs. Point `src` to your files (you can drag MP3/WAV into `assets/` and update paths).
- Tweak colors in `:root` within `styles.css`.
- Add pages/sections by duplicating the section blocks in `index.html` and wiring up in `script.js`.

## Notes
- All assets are local and license-free. The tone WAV is generated and included under CC0.
- This project intentionally avoids Spotify trademarks/logos; feel free to rename the brand.
