# Raj ❤️ Vaidhahi — Ultra-Premium Royal Indian Digital Wedding Invitation

A full-stack luxury digital wedding invitation built with **React 18**, **Framer Motion**, **Vite**, and **Express + SQLite (`node:sqlite`)** for Render and Node.js hosting.

## Features

- **Royal Indian Wedding Aesthetic:** Royal Burgundy, Champagne Gold, Ivory White, Soft Blush Pink & Deep Maroon palette with rotating mandalas, floating flower petals, and gold-foil typography.
- **Cinematic 3D Opening Envelope:** Smooth, unhurried 3D envelope opening animation with golden wax seal (`R♥V`) and *"OPEN INVITATION"* button.
- **Couple Portraits & Photo Gallery:** Separate editable groom/bride portrait arches, plus a full-width horizontal sliding gallery with touch-swipe support and full-screen lightbox.
- **Live Countdown & Ceremonies:** Real-time Days/Hours/Minutes/Seconds countdown and 5 ceremony cards (*Haldi*, *Mehendi*, *Sangeet*, *Wedding*, *Reception*) with clearly marked editable placeholders.
- **Venue & Google Maps:** Honest placeholder card until real venue coordinates/address are provided, automatically enabling Google Maps embed & *Get Directions*.
- **In-App Studio Customizer:** Built-in Studio Editor to customize dates, couple names, portraits, ceremonies, venue/Google Maps, and family details persisted via Express + SQLite.
- **Traditional Indian Music, PDF & Sharing:** Melodious traditional Indian Bansuri, Santoor & Tanpura Raga Bhupali soundscape starting on envelope open (with ON/OFF toggle), A4 PDF invitation export, link sharing, and floating WhatsApp share (`?guest=1`).

## Quick Start (Local Machine)

```powershell
npm install
npm start
```
Open **http://localhost:5000** in your browser.

## Deploy to Render (GitHub -> Render Web Service)

All files are structured cleanly in a single directory so uploading directly to GitHub works with zero missing subfolders:

1. Upload all source files (do **not** upload `node_modules/` or `dist/`) to your GitHub repository.
2. On **Render.com**, connect your GitHub repository as a **Web Service**:
   - **Runtime:** `Node`
   - **Build Command:** `npm install && npm run build`
   - **Start Command:** `node index.js` (or `node server/index.js` — both work automatically)
   - **Health Check Path:** `/api/health`
   - **Environment Variable:** `NODE_VERSION` = `22`

## Editing Wedding Details & Placeholders

Edit `weddingConfig.js` before pushing to GitHub, or click **Studio** inside the live site to edit dates, portraits, ceremonies, and venue/Google Maps.
