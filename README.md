# PoseBuddy

Pull the best poses from any video or burst of photos, on your phone. Everything runs in the browser. Nothing is uploaded.

## What it does
- **Upload video:** samples frames across the clip, scores each on sharpness, lighting and framing, drops near-duplicates, and shows the best 8 at full resolution.
- **Upload photos:** scores and ranks up to 24 photos (with EXIF orientation support).
- **Camera burst:** live camera with countdown, interval, shot count, frame shape guide (`3:4`, `1:1`, `9:16`), mirror toggle, front/rear flip, and flash.
- **Frame viewer:** swipe, zoom, like, choose, delete, download JPEG, or share to Photos.
- **Multi-frame download & Strip maker:** download single JPEGs directly, download multiple selected frames as individual JPEGs or a single ZIP archive, share directly to Apple Photos / Android Share Sheet, or export a photo strip / 2x2 grid PNG.
- **Warm Light & Charcoal Dark themes:** smooth color-morphing theme toggle between Apple-inspired warm light mode and flat matte charcoal dark mode.
- **Private and offline:** frames stay in the browser (IndexedDB) until deleted. Installable PWA with offline app shell.

## Files
| File | Purpose |
|---|---|
| `index.html` | Full single-file app (HTML, CSS, JS, zero build step) |
| `manifest.webmanifest`, `icons/` | Installable PWA manifest and icons |
| `sw.js` | Offline support (service worker) |
| `vercel.json` | Security & cache headers (CSP, camera permission) |

## Deploy on Vercel
1. Push this folder to GitHub (or run `vercel --prod` from this directory).
2. In Vercel, import the `posebuddy` repository. Framework preset: **Other**. No build command. Output directory: leave empty (`.`).
3. Open the deployed HTTPS URL on iOS Safari or Android Chrome for camera & native share support.
