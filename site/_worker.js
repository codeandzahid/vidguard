// Serve the static site with cross-origin isolation headers so the
// multi-threaded ffmpeg.wasm core can use SharedArrayBuffer (faster edit).
export default {
  async fetch(request, env) {
    const res = await env.ASSETS.fetch(request);
    const headers = new Headers(res.headers);
    headers.set('Cross-Origin-Opener-Policy', 'same-origin');
    headers.set('Cross-Origin-Embedder-Policy', 'credentialless');
    return new Response(res.body, { status: res.status, headers });
  }
};
