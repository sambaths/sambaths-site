import { defineMiddleware } from 'astro:middleware';

// The sketchpad lives only on draw.sambaths.com. This rewrites that subdomain's
// root to the draw page and keeps the route off sambaths.com.
const DRAW_HOST = 'draw.sambaths.com';
const DRAW_ROUTE = '/draw';

// The home page is rendered on demand (so this middleware runs for it), so it is
// cached at the CDN edge to keep it as fast as the prerendered version was.
const HTML_CACHE = 'public, s-maxage=3600, stale-while-revalidate=86400';

export const onRequest = defineMiddleware(async (context, next) => {
  const host = context.url.host.split(':')[0];
  const isDrawHost = host === DRAW_HOST;

  if (isDrawHost && context.url.pathname === '/') {
    const rewritten = await context.rewrite(DRAW_ROUTE);
    rewritten.headers.set('Cache-Control', HTML_CACHE);
    return rewritten;
  }

  if (!isDrawHost && context.url.pathname === DRAW_ROUTE) {
    return new Response('Not found', { status: 404 });
  }

  const response = await next();

  if (context.url.pathname === '/') {
    response.headers.set('Cache-Control', HTML_CACHE);
  }

  return response;
});
