import { defineMiddleware } from 'astro:middleware';
import { logger } from '@lib/logger';

export const onRequest = defineMiddleware(async (context, next) => {
  const requestId = crypto.randomUUID();
  context.locals.requestId = requestId;

  const { method } = context.request;
  const path = new URL(context.request.url).pathname;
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
