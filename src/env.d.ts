/// <reference path="../.astro/types.d.ts" />
/// <reference types="astro/client" />

// ─── Cloudflare D1 (SQLite) — types minimaux sans package externe ───────────

interface D1PreparedStatement {
  bind(...values: unknown[]): D1PreparedStatement;
  first<T = Record<string, unknown>>(colName?: string): Promise<T | null>;
  run(): Promise<{ success: boolean; meta: Record<string, unknown> }>;
  all<T = Record<string, unknown>>(): Promise<{ results: T[]; success: boolean }>;
  raw<T = unknown[]>(): Promise<T[]>;
}

interface D1Database {
  prepare(query: string): D1PreparedStatement;
  exec(query: string): Promise<{ count: number; duration: number }>;
  batch<T = Record<string, unknown>>(
    statements: D1PreparedStatement[]
  ): Promise<{ results: T[]; success: boolean }[]>;
}

// ─── Cloudflare R2 (stockage images) ─────────────────────────────────────────

interface R2Object {
  key: string;
  size: number;
  etag: string;
}

interface R2Bucket {
  put(
    key: string,
    value: ArrayBuffer | ReadableStream | Blob,
    options?: { httpMetadata?: { contentType?: string } }
  ): Promise<R2Object>;
  delete(key: string): Promise<void>;
}

// ─── Cloudflare runtime env (D1 + R2 + secrets) ──────────────────────────────

interface CloudflareRuntimeEnv {
  IMAGES: R2Bucket;
  R2_PUBLIC_URL: string;
  DB: D1Database;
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
  readonly PUBLIC_GOOGLE_MAPS_API_KEY: string;
  readonly GOOGLE_PLACES_API_KEY: string;
  readonly GOOGLE_PLACE_ID: string;
  readonly GOOGLE_OAUTH_CLIENT_ID: string;
  readonly GOOGLE_OAUTH_CLIENT_SECRET: string;
  readonly GOOGLE_OAUTH_REFRESH_TOKEN: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
