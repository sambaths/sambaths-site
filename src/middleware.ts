import { defineMiddleware } from 'astro:middleware';

// The sketchpad lives only on draw.sambaths.com. This rewrites that subdomain's
// root to the draw page and keeps the route off sambaths.com.
const DRAW_HOST = 'draw.sambaths.com';
const DRAW_ROUTE = '/draw';

export const onRequest = defineMiddleware((context, next) => {
  const host = context.url.host.split(':')[0];
  const isDrawHost = host === DRAW_HOST;

  if (isDrawHost && context.url.pathname === '/') {
    return context.rewrite(DRAW_ROUTE);
  }

  if (!isDrawHost && context.url.pathname === DRAW_ROUTE) {
    return new Response('Not found', { status: 404 });
  }

  return next();
});
