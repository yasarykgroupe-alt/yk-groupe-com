import { marked } from 'marked';

// ─── Configuration marked ────────────────────────────────────────────────────
// Appliquée une seule fois au chargement du module.
marked.use({ gfm: true, breaks: false });

// ─── Types ───────────────────────────────────────────────────────────────────

export interface BlogCategory {
  id: number;
  name: string;
  slug: string;
  color: string;
}

export interface BlogArticle {
  id: number;
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  category_id: number | null;
  category_name: string | null;
  category_slug: string | null;
  category_color: string | null;
  author: string;
  featured_image_url: string | null;
  featured_image_alt: string | null;
  og_image_url: string | null;
  meta_description: string | null;
  focus_keyword: string | null;
  status: 'draft' | 'published';
  schema_type: string;
  reading_time_min: number;
  word_count: number;
  faq_json: string | null;
  published_at: string | null;
  created_at: string;
  updated_at: string;
}

export interface FaqItem {
  q: string;
  a: string;
}

export interface TocItem {
  level: number;
  id: string;
  text: string;
}

// ─── Markdown ────────────────────────────────────────────────────────────────

export function renderMarkdown(content: string): string {
  let html = marked.parse(content) as string;

  // Injecte des IDs uniques sur les h2/h3 pour la table des matières
  const usedIds = new Map<string, number>();
  html = html.replace(/<h([23])([^>]*)>([\s\S]*?)<\/h\1>/g, (_, lvl: string, attrs: string, inner: string) => {
    if (attrs.includes('id="')) return `<h${lvl}${attrs}>${inner}</h${lvl}>`;
    const clean = inner.replace(/<[^>]+>/g, '');
    const base = clean
      .toLowerCase()
      .normalize('NFD')
      .replace(/[̀-ͯ]/g, '')
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '')
      .slice(0, 60);
    const count = usedIds.get(base) ?? 0;
    usedIds.set(base, count + 1);
    const id = count === 0 ? base : `${base}-${count + 1}`;
    return `<h${lvl}${attrs} id="${id}">${inner}</h${lvl}>`;
  });

  // Ajoute rel="noopener noreferrer" + target="_blank" sur les liens externes
  html = html.replace(
    /<a\s+href="(https?:\/\/(?!yk-groupe\.com)[^"]+)"/g,
    '<a href="$1" target="_blank" rel="noopener noreferrer"',
  );

  return html;
}

function decodeEntities(text: string): string {
  return text
    .replace(/&#(\d+);/g, (_, code: string) => String.fromCharCode(parseInt(code, 10)))
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&apos;/g, "'");
}

export function extractToc(html: string): TocItem[] {
  const toc: TocItem[] = [];
  const re = /<h([23])[^>]*\sid="([^"]+)"[^>]*>([\s\S]*?)<\/h[23]>/g;
  let m: RegExpExecArray | null;
  while ((m = re.exec(html)) !== null) {
    toc.push({
      level: parseInt(m[1]!),
      id: m[2]!,
      text: decodeEntities(m[3]!.replace(/<[^>]+>/g, '').trim()),
    });
  }
  return toc;
}

// ─── Utilitaires ─────────────────────────────────────────────────────────────

export function slugify(text: string): string {
  return text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 80);
}

export function calcReadingTime(content: string): number {
  const words = content.trim().split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.ceil(words / 200));
}

export function calcWordCount(content: string): number {
  return content.trim().split(/\s+/).filter(Boolean).length;
}

export function formatDateFr(iso: string | null | undefined): string {
  if (!iso) return '';
  return new Intl.DateTimeFormat('fr-FR', { year: 'numeric', month: 'long', day: 'numeric' }).format(new Date(iso));
}

// ─── DB helpers ──────────────────────────────────────────────────────────────

const ARTICLE_SELECT = `
  a.*,
  c.name  AS category_name,
  c.slug  AS category_slug,
  c.color AS category_color
  FROM blog_articles a
  LEFT JOIN blog_categories c ON c.id = a.category_id
`;

export async function getCategories(db: D1Database): Promise<BlogCategory[]> {
  const res = await db
    .prepare('SELECT id, name, slug, color FROM blog_categories ORDER BY name ASC')
    .all<BlogCategory>();
  return res.results ?? [];
}

export async function getArticles(
  db: D1Database,
  opts: { status?: 'draft' | 'published'; limit?: number } = {},
): Promise<BlogArticle[]> {
  const conditions: string[] = [];
  const binds: unknown[] = [];
  if (opts.status) { conditions.push('a.status = ?'); binds.push(opts.status); }
  const where = conditions.length ? `WHERE ${conditions.join(' AND ')}` : '';
  const limit = opts.limit ? `LIMIT ${opts.limit}` : '';
  const sql = `SELECT ${ARTICLE_SELECT} ${where} ORDER BY a.published_at DESC, a.created_at DESC ${limit}`;
  const stmt = binds.length ? db.prepare(sql).bind(...binds) : db.prepare(sql);
  const res = await stmt.all<BlogArticle>();
  return res.results ?? [];
}

export async function getArticleBySlug(db: D1Database, slug: string): Promise<BlogArticle | null> {
  const res = await db
    .prepare(`SELECT ${ARTICLE_SELECT} WHERE a.slug = ?`)
    .bind(slug)
    .first<BlogArticle>();
  return res ?? null;
}

export async function getArticleById(db: D1Database, id: number): Promise<BlogArticle | null> {
  const res = await db
    .prepare(`SELECT ${ARTICLE_SELECT} WHERE a.id = ?`)
    .bind(id)
    .first<BlogArticle>();
  return res ?? null;
}

export interface ArticleInput {
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  category_id: number | null;
  author: string;
  featured_image_url: string | null;
  featured_image_alt: string | null;
  og_image_url: string | null;
  meta_description: string | null;
  focus_keyword: string | null;
  status: 'draft' | 'published';
  schema_type: string;
  faq_json: string | null;
  published_at: string | null;
}

export async function createArticle(db: D1Database, input: ArticleInput): Promise<BlogArticle | null> {
  const reading_time_min = calcReadingTime(input.content);
  const word_count = calcWordCount(input.content);
  const res = await db
    .prepare(
      `INSERT INTO blog_articles
         (slug,title,excerpt,content,category_id,author,
          featured_image_url,featured_image_alt,og_image_url,
          meta_description,focus_keyword,status,schema_type,
          reading_time_min,word_count,faq_json,published_at)
       VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)
       RETURNING id`,
    )
    .bind(
      input.slug, input.title, input.excerpt, input.content,
      input.category_id, input.author,
      input.featured_image_url, input.featured_image_alt, input.og_image_url,
      input.meta_description, input.focus_keyword,
      input.status, input.schema_type,
      reading_time_min, word_count,
      input.faq_json, input.published_at,
    )
    .first<{ id: number }>();
  if (!res) return null;
  return getArticleById(db, res.id);
}

export async function updateArticle(
  db: D1Database,
  id: number,
  input: Partial<ArticleInput>,
): Promise<BlogArticle | null> {
  const current = await getArticleById(db, id);
  if (!current) return null;
  const m = { ...current, ...input };
  const reading_time_min = calcReadingTime(m.content);
  const word_count = calcWordCount(m.content);
  await db
    .prepare(
      `UPDATE blog_articles SET
         slug=?,title=?,excerpt=?,content=?,category_id=?,author=?,
         featured_image_url=?,featured_image_alt=?,og_image_url=?,
         meta_description=?,focus_keyword=?,status=?,schema_type=?,
         reading_time_min=?,word_count=?,faq_json=?,published_at=?,
         updated_at=datetime('now')
       WHERE id=?`,
    )
    .bind(
      m.slug, m.title, m.excerpt, m.content,
      m.category_id, m.author,
      m.featured_image_url, m.featured_image_alt, m.og_image_url,
      m.meta_description, m.focus_keyword,
      m.status, m.schema_type,
      reading_time_min, word_count,
      m.faq_json, m.published_at,
      id,
    )
    .run();
  return getArticleById(db, id);
}

export async function deleteArticle(db: D1Database, id: number): Promise<boolean> {
  const res = await db.prepare('DELETE FROM blog_articles WHERE id = ?').bind(id).run();
  return (res.meta?.changes ?? 0) > 0;
}
