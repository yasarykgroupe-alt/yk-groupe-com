// ─────────────────────────────────────────────────────────────────────────────
//  Parsing d'une réponse Google PageSpeed Insights v5 → AuditResult compact.
//
//  Extrait des bruts Lighthouse :
//   - 4 scores normalisés 0–100 (perf / a11y / seo / best-practices)
//   - Un score global = moyenne des 4
//   - Top 5 audits non-passants (score < 0.9), triés par sévérité
// ─────────────────────────────────────────────────────────────────────────────

export interface AuditResult {
  scores: {
    performance: number;
    accessibility: number;
    seo: number;
    bestPractices: number;
  };
  overall: number;
  finalUrl: string;
  recommendations: Array<{
    id: string;
    title: string;
    description: string;
    impact: 'high' | 'medium' | 'low';
    category: 'performance' | 'accessibility' | 'seo' | 'best-practices';
  }>;
  fetchedAt: string;
}

export interface LighthouseAudit {
  score: number | null;
  title?: string;
  description?: string;
}

export interface LighthouseResult {
  finalUrl?: string;
  requestedUrl?: string;
  categories?: Record<string, { score?: number | null; auditRefs?: Array<{ id: string }> }>;
  audits?: Record<string, LighthouseAudit>;
}

const CATEGORY_MAP: Record<string, AuditResult['recommendations'][number]['category']> = {
  performance: 'performance',
  accessibility: 'accessibility',
  seo: 'seo',
  'best-practices': 'best-practices',
};

export function parseLighthouse(lhr: LighthouseResult, requestedUrl: string): AuditResult {
  const cats = lhr.categories ?? {};
  const scores = {
    performance: Math.round((cats.performance?.score ?? 0) * 100),
    accessibility: Math.round((cats.accessibility?.score ?? 0) * 100),
    seo: Math.round((cats.seo?.score ?? 0) * 100),
    bestPractices: Math.round((cats['best-practices']?.score ?? 0) * 100),
  };
  const overall = Math.round(
    (scores.performance + scores.accessibility + scores.seo + scores.bestPractices) / 4
  );

  const audits = lhr.audits ?? {};
  const auditToCategory: Record<string, AuditResult['recommendations'][number]['category']> = {};
  for (const [catKey, cat] of Object.entries(cats)) {
    const mapped = CATEGORY_MAP[catKey];
    if (mapped && cat.auditRefs) {
      for (const ref of cat.auditRefs) auditToCategory[ref.id] = mapped;
    }
  }

  const recommendations = Object.entries(audits)
    .filter(([, a]) => typeof a.score === 'number' && a.score < 0.9)
    .map(([id, a]) => {
      const score = a.score as number;
      const impact: 'high' | 'medium' | 'low' =
        score < 0.5 ? 'high' : score < 0.75 ? 'medium' : 'low';
      return {
        id,
        title: a.title ?? id,
        description: (a.description ?? '')
          .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
          .slice(0, 280),
        impact,
        category: auditToCategory[id] ?? 'performance',
        score,
      };
    })
    .sort((a, b) => a.score - b.score)
    .slice(0, 5)
    .map(({ score: _score, ...rest }) => rest);

  return {
    scores,
    overall,
    finalUrl: lhr.finalUrl ?? requestedUrl,
    recommendations,
    fetchedAt: new Date().toISOString(),
  };
}

// Validation structurelle minimale d'une réponse PSI brute reçue du browser.
// Empêche un attaquant d'envoyer un payload arbitraire à /audit/save sans avoir
// vraiment appelé PSI. Vérifie que la structure attendue est présente — pas de
// validation de score (l'attaquant pourrait toujours envoyer 100/100 mais
// l'urlHash vérifié plus haut limite l'impact à ses propres URLs).
export function looksLikeLighthouseResult(lhr: unknown): lhr is LighthouseResult {
  if (!lhr || typeof lhr !== 'object') return false;
  const obj = lhr as Record<string, unknown>;
  if (typeof obj.categories !== 'object' || obj.categories === null) return false;
  if (typeof obj.audits !== 'object' || obj.audits === null) return false;
  const cats = obj.categories as Record<string, unknown>;
  // Au moins une des 4 catégories attendues doit être présente
  return ['performance', 'accessibility', 'seo', 'best-practices'].some((c) => c in cats);
}
