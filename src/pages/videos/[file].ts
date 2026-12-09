// src/pages/videos/[file].ts
// Sirve los videos del Hero desde R2 (binding MEDIA en wrangler.jsonc).
// Workers no admite assets de más de 25 MB, así que los videos viven en R2
// y se mantienen las mismas URLs (/videos/planta-aereo.webm|mp4).
import type { APIRoute } from 'astro';

export const prerender = false;

const CONTENT_TYPES: Record<string, string> = {
  mp4: 'video/mp4',
  webm: 'video/webm',
};

function parseRange(header: string | null, size: number) {
  const match = header?.match(/^bytes=(\d*)-(\d*)$/);
  if (!match) return undefined;
  const [, startStr, endStr] = match;
  if (startStr === '' && endStr === '') return undefined;
  if (startStr === '') {
    // bytes=-N → últimos N bytes
    const suffix = Math.min(Number(endStr), size);
    return { offset: size - suffix, length: suffix };
  }
  const start = Number(startStr);
  const end = endStr === '' ? size - 1 : Math.min(Number(endStr), size - 1);
  if (start > end || start >= size) return null; // rango no satisfacible
  return { offset: start, length: end - start + 1 };
}

const handler: APIRoute = async ({ params, request, locals }) => {
  const file = params.file ?? '';
  const ext = file.split('.').pop() ?? '';
  const contentType = CONTENT_TYPES[ext];
  if (!contentType || file.includes('/')) {
    return new Response('Not found', { status: 404 });
  }

  const bucket = locals.runtime.env.MEDIA;
  const key = `videos/${file}`;

  const head = await bucket.head(key);
  if (!head) return new Response('Not found', { status: 404 });

  const headers = new Headers({
    'Content-Type': contentType,
    'Accept-Ranges': 'bytes',
    'Cache-Control': 'public, max-age=31536000, immutable',
    ETag: head.httpEtag,
  });

  if (request.headers.get('If-None-Match') === head.httpEtag) {
    return new Response(null, { status: 304, headers });
  }

  const range = parseRange(request.headers.get('Range'), head.size);
  if (range === null) {
    headers.set('Content-Range', `bytes */${head.size}`);
    return new Response(null, { status: 416, headers });
  }

  if (request.method === 'HEAD') {
    headers.set('Content-Length', String(head.size));
    return new Response(null, { status: 200, headers });
  }

  const object = await bucket.get(key, range ? { range } : undefined);
  if (!object) return new Response('Not found', { status: 404 });

  if (range) {
    headers.set('Content-Range', `bytes ${range.offset}-${range.offset + range.length - 1}/${head.size}`);
    headers.set('Content-Length', String(range.length));
    return new Response(object.body, { status: 206, headers });
  }

  headers.set('Content-Length', String(head.size));
  return new Response(object.body, { status: 200, headers });
};

export const GET = handler;
export const HEAD = handler;
