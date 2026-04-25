/// <reference path="../.astro/types.d.ts" />
/// <reference types="astro/client" />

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
