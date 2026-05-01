import { describe, it, expect } from 'vitest';
import {
  escapeHtml,
  timingSafeEqual,
  checkOrigin,
  hashToken,
  checkRateLimit,
  type RateLimitOptions,
} from '../security';

// ─── escapeHtml ───────────────────────────────────────────────────────────────

describe('escapeHtml', () => {
  it('escapes & < > " \'', () => {
    expect(escapeHtml('&')).toBe('&amp;');
    expect(escapeHtml('<')).toBe('&lt;');
    expect(escapeHtml('>')).toBe('&gt;');
    expect(escapeHtml('"')).toBe('&quot;');
    expect(escapeHtml("'")).toBe('&#x27;');
  });

  it('escapes an XSS payload', () => {
    const input = '<script>alert("xss")</script>';
    expect(escapeHtml(input)).toBe('&lt;script&gt;alert(&quot;xss&quot;)&lt;/script&gt;');
  });

  it('leaves safe text untouched', () => {
    expect(escapeHtml('Bonjour le monde')).toBe('Bonjour le monde');
  });

  it('handles empty string', () => {
    expect(escapeHtml('')).toBe('');
  });
});

// ─── timingSafeEqual ─────────────────────────────────────────────────────────

describe('timingSafeEqual', () => {
  it('returns true for identical strings', () => {
    expect(timingSafeEqual('abc', 'abc')).toBe(true);
  });

  it('returns false for different strings of same length', () => {
    expect(timingSafeEqual('abc', 'abd')).toBe(false);
  });

  it('returns false for different lengths', () => {
    expect(timingSafeEqual('abc', 'abcd')).toBe(false);
  });

  it('returns true for empty strings', () => {
    expect(timingSafeEqual('', '')).toBe(true);
  });

  it('handles 64-char hex hashes', () => {
    const a = 'a'.repeat(64);
    const b = 'a'.repeat(64);
    expect(timingSafeEqual(a, b)).toBe(true);
    const c = 'a'.repeat(63) + 'b';
    expect(timingSafeEqual(a, c)).toBe(false);
  });
});

// ─── hashToken ────────────────────────────────────────────────────────────────

describe('hashToken', () => {
  it('returns a 64-char lowercase hex string', async () => {
    const hash = await hashToken('my-secret-token');
    expect(hash).toHaveLength(64);
    expect(hash).toMatch(/^[0-9a-f]+$/);
  });

  it('is deterministic', async () => {
    const h1 = await hashToken('test');
    const h2 = await hashToken('test');
    expect(h1).toBe(h2);
  });

  it('produces different hashes for different inputs', async () => {
    const h1 = await hashToken('tokenA');
    const h2 = await hashToken('tokenB');
    expect(h1).not.toBe(h2);
  });
});

// ─── checkOrigin ─────────────────────────────────────────────────────────────

function makeRequest(headers: Record<string, string>): Request {
  return new Request('https://yk-groupe.com/api/test', { method: 'POST', headers });
}

describe('checkOrigin', () => {
  it('allows a listed origin', () => {
    const req = makeRequest({ origin: 'https://yk-groupe.com' });
    expect(checkOrigin(req)).toBe(true);
  });

  it('allows localhost in dev', () => {
    const req = makeRequest({ origin: 'http://localhost:4321' });
    expect(checkOrigin(req)).toBe(true);
  });

  it('allows any *.pages.dev origin', () => {
    const req = makeRequest({ origin: 'https://yk-groupe-abc123.pages.dev' });
    expect(checkOrigin(req)).toBe(true);
  });

  it('blocks an unknown origin', () => {
    const req = makeRequest({ origin: 'https://evil.com' });
    expect(checkOrigin(req)).toBe(false);
  });

  it('falls back to Referer when Origin is absent', () => {
    const req = makeRequest({ referer: 'https://yk-groupe.com/admin/' });
    expect(checkOrigin(req)).toBe(true);
  });

  it('blocks when Referer origin is unknown', () => {
    const req = makeRequest({ referer: 'https://evil.com/page' });
    expect(checkOrigin(req)).toBe(false);
  });

  it('blocks when neither Origin nor Referer is present', () => {
    const req = makeRequest({});
    expect(checkOrigin(req)).toBe(false);
  });

  it('blocks a malformed Referer', () => {
    const req = makeRequest({ referer: 'not-a-url' });
    expect(checkOrigin(req)).toBe(false);
  });

  it('accepts extra origins from env var', () => {
    const req = makeRequest({ origin: 'https://staging.example.com' });
    expect(checkOrigin(req, 'https://staging.example.com')).toBe(true);
  });
});

// ─── checkRateLimit ───────────────────────────────────────────────────────────

function makeKv(store: Map<string, string> = new Map()): KVNamespace {
  return {
    get: (key) => Promise.resolve(store.get(key) ?? null),
    put: (key, value) => { store.set(key, value); return Promise.resolve(); },
    delete: (key) => { store.delete(key); return Promise.resolve(); },
  };
}

function makeOpts(overrides: Partial<RateLimitOptions> = {}): RateLimitOptions {
  return {
    kv: makeKv(),
    ip: '1.2.3.4',
    key: 'login',
    limit: 3,
    windowSeconds: 900,
    ...overrides,
  };
}

describe('checkRateLimit', () => {
  it('allows requests under the limit', async () => {
    const opts = makeOpts();
    expect(await checkRateLimit(opts)).toBe(true);
    expect(await checkRateLimit(opts)).toBe(true);
    expect(await checkRateLimit(opts)).toBe(true);
  });

  it('blocks the request that hits the limit', async () => {
    const opts = makeOpts({ limit: 2 });
    await checkRateLimit(opts);
    await checkRateLimit(opts);
    expect(await checkRateLimit(opts)).toBe(false);
  });

  it('fails open when kv is undefined', async () => {
    const opts = makeOpts({ kv: undefined });
    expect(await checkRateLimit(opts)).toBe(true);
  });

  it('fails open when kv throws', async () => {
    const brokenKv: KVNamespace = {
      get: () => Promise.reject(new Error('KV error')),
      put: () => Promise.reject(new Error('KV error')),
      delete: () => Promise.reject(new Error('KV error')),
    };
    const opts = makeOpts({ kv: brokenKv });
    expect(await checkRateLimit(opts)).toBe(true);
  });

  it('scopes counters per key+ip combination', async () => {
    const store = new Map<string, string>();
    const kv = makeKv(store);
    const optsA = makeOpts({ kv, ip: '1.1.1.1', key: 'login', limit: 1 });
    const optsB = makeOpts({ kv, ip: '2.2.2.2', key: 'login', limit: 1 });
    expect(await checkRateLimit(optsA)).toBe(true);
    expect(await checkRateLimit(optsA)).toBe(false); // IP A exhausted
    expect(await checkRateLimit(optsB)).toBe(true);  // IP B still allowed
  });
});
