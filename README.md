# Our Little Forever · 1.1

React + Vite + TypeScript, custom CSS, self-hosted fonts, no database or application backend. Built from the supplied revision; no earlier implementation or nine-feature Version 1.0 list was present in this workspace, so preservation against that version cannot be verified.

## Run

```sh
npm install
npm run dev
npm test
npm run build
```

Cloudflare Pages: build command `npm run build`, output directory `dist`, Node 22 or newer. Do not publish personal assets before completing [deployment verification](docs/DEPLOYMENT.md).

## Editing

Latest design revision: both childhood photograph frames are removed from Chapter 1. The opening now uses text only, retaining “Two beginnings. One beautiful possibility.” The photo configuration below is reserved for a future approved reintroduction and is not rendered.

Copy authorized photographs into `public/private/` and set both `photos[].src` values in `src/content.ts` to same-origin paths such as `/private/beginning-01.jpg`. Adjust `position` for cropping. These filenames do not provide security; Cloudflare Access must protect all paths. Until then, CSS text placeholders have equal dimensions. No images or icons have been generated.

Set `audio.src` to a same-origin audio file when selected. Music never autoplays; a missing source leaves a quiet disabled control, and playback failures are announced. Use an iPhone-compatible audio encoding such as MP3 and test the selected file on both phones.

All story copy and the explicit-offset countdown target live in `src/content.ts`. Countdown updates from the clock rather than decrementing counters, catches up after backgrounding, and replaces only its own area at the target instant. First-visit state is the only localStorage entry. Storage denial does not block browsing. Reduced motion disables animations.

## Current acceptance status

- Four chapters, Romans 8:25 (NIV) in Chapter 3, shared perspective, IST target, responsive styling, gentle nonblocking first visit, manual music control, and special-date transition implemented. Per the latest revision, Chapter 4 has no scripture block and the footer installation guidance is removed.
- Manifest and privacy-first service worker implemented. No private page, asset, or font is placed in Cache Storage. An open page keeps counting without a connection; offline reopening shows a neutral reconnect screen after the service worker has activated.
- Actual photos, song, and approved Home Screen icon remain pending. Manifest icons are intentionally empty until approval. Add approved 192px/512px assets to manifest and a 180px `apple-touch-icon` link to HTML when supplied; install UI/icon quality is not yet accepted.
- Cloudflare Access setup, deployment, iPhone authentication/session behavior, Home Screen installation, and actual audio playback are pending external verification.
- No native widget implementation. Scriptable or another iPhone widget app may be investigated after the main website is accepted; this website cannot install a native widget.

The original supplied chapter 4 sentence mentioning “distance” is retained verbatim; no geographical detail, names, denominations, or family circumstances are disclosed.
