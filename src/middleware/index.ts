import { defineMiddleware } from 'astro:middleware';
import { logger } from '@lib/logger';

const CANONICAL_HOST = 'yk-groupe.com';

export const onRequest = defineMiddleware(async (context, next) => {
  // Redirect www → apex (couvre les routes SSR que _redirects n'attrape pas)
  const requestUrl = new URL(context.request.url);
  if (requestUrl.hostname === `www.${CANONICAL_HOST}`) {
    requestUrl.hostname = CANONICAL_HOST;
    return Response.redirect(requestUrl.toString(), 301);
  }

  const requestId = crypto.randomUUID();
  context.locals.requestId = requestId;

  const { method } = context.request;
  const path = requestUrl.pathname;
  const start = Date.now();

  try {
    const response = await next();

    if (path.startsWith('/api/')) {
      logger.info('api_request', {
        requestId,
        method,
        path,
        status: response.status,
        durationMs: Date.now() - start,
      });
    }

    return response;
  } catch (err) {
    logger.error('unhandled_error', {
      requestId,
      method,
      path,
      durationMs: Date.now() - start,
      error: err instanceof Error ? err.message : String(err),
    });
    return new Response('Internal Server Error', { status: 500 });
  }
});
