# VidGuard

Browser-only video editor website. Live: https://vidguard-6ds.pages.dev/

- Video never uploads to a server, so there is no slow upload.
  Editing runs on the phone/computer with ffmpeg.wasm (multi-thread core when
  SharedArrayBuffer is available via COOP/COEP headers from `site/_worker.js`,
  single-thread fallback otherwise). First use downloads the editor (~30 MB).
- Flow: choose video → one own/permission/CC tick → Edit → live % bar →
  preview + download MP4 + similarity report (visual dHash %, audio %) +
  fingerprint JSON download.
- Edit: blurred-background reframe, colour grade, white frame line, 4% faster
  pace, audio restyle + quiet generated soundtrack. Max 100 MB, max 3 minutes,
  long side capped at 1280, ultrafast preset.
- Legal own-video only. No watermark removal, no fingerprint spoofing, no
  bypass. Similarity report is perceptual only — not Content ID, not clearance.

Deploy the `site/` folder to Cloudflare Pages (project name: `vidguard`).


## FFmpeg asset routing

The Pages `_worker.js` proxies the pinned FFmpeg package assets from jsDelivr
under this site's own origin and caches successful responses at Cloudflare's edge.
The browser imports the FFmpeg wrapper and creates its class worker using same-origin
URLs. Keep the wrapper/core package versions in `site/index.html` aligned when
upgrading. Deploy the contents of `site/` to Cloudflare Pages with Workers support
(Advanced Mode, using the included `_worker.js`).
