/// <reference path="../.astro/types.d.ts" />
/// <reference types="astro/client" />

// ─── Cloudflare D1 (SQLite) — types minimaux sans package externe ───────────

interface D1PreparedStatement {
  bind(...values: unknown[]): D1PreparedStatement;
  first<T = Record<string, unknown>>(colName?: string): Promise<T | null>;
  run(): Promise<{ success: boolean; meta: { changes: number; last_row_id: number; [key: string]: unknown } }>;
  all<T = Record<string, unknown>>(): Promise<{ results: T[]; success: boolean }>;
  raw<T = unknown[]>(): Promise<T[]>;
}

// ─── Cloudflare KV Namespace ─────────────────────────────────────────────────

interface KVNamespace {
  get(key: string): Promise<string | null>;
  put(key: string, value: string, options?: { expirationTtl?: number }): Promise<void>;
  delete(key: string): Promise<void>;
}

interface D1Database {
  prepare(query: string): D1PreparedStatement;
  exec(query: string): Promise<{ count: number; duration: number }>;
  batch<T = Record<string, unknown>>(
    statements: D1PreparedStatement[]
  ): Promise<{ results: T[]; success: boolean }[]>;
}

// ─── Cloudflare runtime env (D1 + secrets) ───────────────────────────────────

// Cloudflare R2 Bucket (binding natif Workers) — minimal type
interface R2Bucket {
  list(opts?: { prefix?: string; limit?: number; cursor?: string }): Promise<{
    objects: Array<{ key: string; size: number; etag: string; uploaded: Date }>;
    truncated: boolean;
    cursor?: string;
    delimitedPrefixes: string[];
  }>;
  get(key: string): Promise<{ body: ReadableStream; key: string; size: number } | null>;
  put(key: string, value: ReadableStream | ArrayBuffer | string, opts?: { httpMetadata?: { contentType?: string } }): Promise<void>;
  delete(key: string): Promise<void>;
}

interface CloudflareRuntimeEnv {
  DB: D1Database;
  RATE_LIMIT?: KVNamespace;
  ASSETS_BUCKET?: R2Bucket;
  CF_ACCOUNT_ID: string;
  R2_ACCESS_KEY_ID: string;
  R2_SECRET_ACCESS_KEY: string;
  R2_PUBLIC_URL: string;
  ADMIN_TOKEN: string;
  RESEND_API_KEY: string;
  CONTACT_EMAIL_FROM: string;
  CONTACT_EMAIL_TO: string;
  TURNSTILE_SECRET_KEY: string;
  PUBLIC_TURNSTILE_SITE_KEY: string;
  PUBLIC_CF_ANALYTICS_TOKEN: string;
  PUBLIC_GOOGLE_MAPS_API_KEY: string;
  GOOGLE_PLACES_API_KEY: string;
  GOOGLE_PLACE_ID: string;
  GOOGLE_OAUTH_CLIENT_ID: string;
  GOOGLE_OAUTH_CLIENT_SECRET: string;
  GOOGLE_OAUTH_REFRESH_TOKEN: string;
  /** Override : "accounts/{id}". Si vide → auto-discovery via accounts.list (caché 1h en KV). */
  GOOGLE_BUSINESS_ACCOUNT_ID?: string;
  /** Override : "locations/{id}". Si vide → auto-discovery via locations.list (caché 1h en KV). */
  GOOGLE_BUSINESS_LOCATION_ID?: string;
  USE_OAUTH_REVIEWS?: string;
  ALLOWED_ORIGINS?: string;
  ALLOW_DB_INIT_IN_PROD?: string;
  NODE_ENV?: string;
}

type Runtime = import('@astrojs/cloudflare').Runtime<CloudflareRuntimeEnv>;

declare namespace App {
  interface Locals extends Runtime {}
}

// ─── Build-time env vars (import.meta.env) ───────────────────────────────────

interface ImportMetaEnv {
  readonly PUBLIC_SITE_URL: string;
  readonly PUBLIC_TURNSTILE_SITE_KEY: string;
  readonly TURNSTILE_SECRET_KEY: string;
  readonly RESEND_API_KEY: string;
  readonly CONTACT_EMAIL_FROM: string;
  readonly CONTACT_EMAIL_TO: string;
  readonly PUBLIC_CF_ANALYTICS_TOKEN: string;
  readonly CF_ACCOUNT_ID: string;
  readonly R2_ACCESS_KEY_ID: string;
  readonly R2_SECRET_ACCESS_KEY: string;
  readonly R2_PUBLIC_URL: string;
  readonly ADMIN_TOKEN: string;
  readonly PUBLIC_GOOGLE_MAPS_API_KEY: string;
  readonly GOOGLE_PLACES_API_KEY: string;
  readonly GOOGLE_PLACE_ID: string;
  readonly GOOGLE_OAUTH_CLIENT_ID: string;
  readonly GOOGLE_OAUTH_CLIENT_SECRET: string;
  readonly GOOGLE_OAUTH_REFRESH_TOKEN: string;
  readonly GOOGLE_BUSINESS_ACCOUNT_ID: string;
  readonly GOOGLE_BUSINESS_LOCATION_ID: string;
  readonly USE_OAUTH_REVIEWS: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
