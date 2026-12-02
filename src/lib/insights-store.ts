import path from 'path';
import { INSIGHTS, type Insight } from '@/data/insights';
import { readJsonStore, writeJsonStore } from './storage';

const INSIGHTS_REDIS_KEY = 'samne:published_insights_v1';
const STORE_PATH = path.join(process.cwd(), 'data', 'published-insights.json');
const SLUG_RE = /^[a-z0-9-]+$/;

export async function getPublishedInsights(): Promise<Insight[]> {
  const parsed = await readJsonStore<unknown>(INSIGHTS_REDIS_KEY, STORE_PATH, []);
  return Array.isArray(parsed) ? (parsed as Insight[]) : [];
}

export async function getAllInsights(): Promise<Insight[]> {
  const published = await getPublishedInsights();
  return [...published, ...INSIGHTS];
}

export async function getInsightBySlug(slug: string): Promise<Insight | undefined> {
  if (!SLUG_RE.test(slug)) return undefined;
  const all = await getAllInsights();
  return all.find((article) => article.slug === slug);
}

export function slugifyTitle(title: string): string {
  const base = title
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, '')
    .trim()
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '')
    .slice(0, 72);
  return base && SLUG_RE.test(base) ? base : `samne-insight-${Date.now()}`;
}

export async function savePublishedInsight(article: Insight): Promise<Insight> {
  const existing = await getPublishedInsights();
  const allSlugs = new Set([...existing, ...INSIGHTS].map((item) => item.slug));

  let uniqueSlug = SLUG_RE.test(article.slug) ? article.slug : slugifyTitle(article.title);
  if (allSlugs.has(uniqueSlug)) {
    uniqueSlug = `${uniqueSlug}-${Date.now().toString(36)}`;
  }

  const finalArticle: Insight = {
    ...article,
    slug: uniqueSlug,
  };

  await writeJsonStore(INSIGHTS_REDIS_KEY, STORE_PATH, [finalArticle, ...existing]);
  return finalArticle;
}

export async function deletePublishedInsight(slug: string): Promise<boolean> {
  if (!SLUG_RE.test(slug)) return false;
  const existing = await getPublishedInsights();
  const next = existing.filter((item) => item.slug !== slug);
  if (next.length === existing.length) return false;

  await writeJsonStore(INSIGHTS_REDIS_KEY, STORE_PATH, next);
  return true;
}
