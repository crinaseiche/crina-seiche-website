/**
 * Cloudflare Pages Function for /videos/* only.
 *
 * Pages answers byte-range requests for static assets with "200" and the whole file.
 * Safari (macOS and iOS) needs "206 Partial Content" to play a video, so this adds it.
 */
export async function onRequest({ request, env }) {
  const assetRequest = new Request(request);
  assetRequest.headers.delete('range'); // always read the whole file; other headers keep caching (304) working
  const asset = await env.ASSETS.fetch(assetRequest);
  if (asset.status !== 200 || !asset.headers.get('content-type')?.startsWith('video/')) return asset;

  const headers = new Headers(asset.headers);
  headers.set('Accept-Ranges', 'bytes');

  // A single range only: "bytes=0-1", "bytes=500-" or "bytes=-500". Anything else gets the whole file.
  const range = /^bytes=(\d*)-(\d*)$/.exec(request.headers.get('range') ?? '');
  if (request.method !== 'GET' || !range || (!range[1] && !range[2])) {
    return new Response(asset.body, { status: 200, headers });
  }

  const file = await asset.arrayBuffer();
  const size = file.byteLength;
  const start = range[1] ? Number(range[1]) : Math.max(size - Number(range[2]), 0);
  const end = range[1] && range[2] ? Math.min(Number(range[2]), size - 1) : size - 1;

  if (start > end) {
    headers.set('Content-Range', `bytes */${size}`);
    headers.delete('Content-Length');
    return new Response(null, { status: 416, headers });
  }

  headers.set('Content-Range', `bytes ${start}-${end}/${size}`);
  headers.set('Content-Length', String(end - start + 1));
  return new Response(new Uint8Array(file, start, end - start + 1), { status: 206, headers });
}
