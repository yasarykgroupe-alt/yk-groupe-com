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
  /** ID widget Trustindex (cf. https://trustindex.io/). Public. Vide → pas de widget injecté. */
  PUBLIC_TRUSTINDEX_WIDGET_ID?: string;
  /** Clé API Google PageSpeed Insights — exposée au browser (referrer-restricted Google Cloud). */
  PUBLIC_PSI_API_KEY: string;
  /** Secret HMAC server-only pour signer les tokens d'audit entre /init et /save. */
  AUDIT_TOKEN_SECRET: string;
  ALLOWED_ORIGINS?: string;
  ALLOW_DB_INIT_IN_PROD?: string;
  NODE_ENV?: string;
  /** Webhook n8n (automatisation 01) — notification lead temps réel + CRM Sheet. */
  N8N_LEAD_WEBHOOK_URL?: string;
  /** Token partagé envoyé en header x-yk-token au webhook n8n (anti-faux-leads). */
  N8N_WEBHOOK_TOKEN?: string;
}

type Runtime = import('@astrojs/cloudflare').Runtime<CloudflareRuntimeEnv>;

declare namespace App {
  interface Locals extends Runtime {
    requestId: string;
  }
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
  readonly PUBLIC_TRUSTINDEX_WIDGET_ID: string;
  readonly PUBLIC_PSI_API_KEY: string;
  readonly AUDIT_TOKEN_SECRET: string;
  readonly N8N_LEAD_WEBHOOK_URL?: string;
  readonly N8N_WEBHOOK_TOKEN?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}

// ─── Globals client : gtag Google Ads + helper de conversions ────────────────
interface Window {
  dataLayer?: unknown[];
  gtag?: (...args: unknown[]) => void;
  /** Déclenche une conversion Google Ads. Défini dans GoogleAds.astro. */
  ykConv?: (
    key: 'rdv' | 'contact' | 'estimateur',
    opts?: Record<string, unknown>,
  ) => void;
}
