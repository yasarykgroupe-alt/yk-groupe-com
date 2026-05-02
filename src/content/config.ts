import { defineCollection } from 'astro:content';

// Blog articles are now managed via Cloudflare D1 (src/lib/blog.ts).
// Content collections are kept empty to avoid orphan imports.
export const collections: Record<string, ReturnType<typeof defineCollection>> = {};
