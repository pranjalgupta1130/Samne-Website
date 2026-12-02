import { NextRequest, NextResponse } from 'next/server';
import { revalidatePath } from 'next/cache';
import { getVerifiedOfficialSession } from '@/lib/official-accounts';
import { getAllInsights, savePublishedInsight, slugifyTitle } from '@/lib/insights-store';
import type { Insight, InsightCategory, InsightSection } from '@/data/insights';

const VALID_CATEGORIES: InsightCategory[] = [
  'Commuter Psychology',
  'Hyperlocal Corridors',
  'Proof & Attribution',
  'Pilot Playbooks',
];

const ALLOWED_COVERS = new Set([
  '/images/stuck-in-traffic-cabin.jpg',
  '/images/your-ad-here-cabin.jpg',
  '/images/day-night-coverage.jpg',
]);

function cleanText(value: unknown, maxLen: number): string {
  if (typeof value !== 'string') return '';
  return value
    .replace(/<[^>]*>/g, '')
    .replace(/[\x00-\x08\x0B\x0C\x0E-\x1F\x7F]/g, ' ')
    .trim()
    .slice(0, maxLen);
}

export async function GET() {
  const insights = await getAllInsights();
  return NextResponse.json({ ok: true, insights });
}

export async function POST(request: NextRequest) {
  const session = await getVerifiedOfficialSession();
  if (!session) {
    return NextResponse.json(
      { ok: false, message: 'Authentication required. Please sign in as a Samne official.' },
      { status: 401 }
    );
  }

  try {
    const body = (await request.json()) as {
      title?: unknown;
      category?: unknown;
      readTime?: unknown;
      excerpt?: unknown;
      coverImage?: unknown;
      keyTakeaways?: unknown;
      sections?: unknown;
    };

    const title = cleanText(body.title, 180);
    const categoryRaw = cleanText(body.category, 60) as InsightCategory;
    const category = VALID_CATEGORIES.includes(categoryRaw) ? categoryRaw : 'Pilot Playbooks';
    const readTime = cleanText(body.readTime, 30) || '4 min read';
    const excerpt = cleanText(body.excerpt, 500);
    const coverRaw = cleanText(body.coverImage, 120);
    const coverImage = ALLOWED_COVERS.has(coverRaw) ? coverRaw : '/images/stuck-in-traffic-cabin.jpg';

    const rawTakeaways = Array.isArray(body.keyTakeaways)
      ? body.keyTakeaways.map((t) => cleanText(t, 280)).filter(Boolean).slice(0, 12)
      : [];

    const rawSections: InsightSection[] = Array.isArray(body.sections)
      ? body.sections
          .slice(0, 20)
          .map((sec) => {
            const s = sec as { heading?: unknown; body?: unknown };
            const heading = cleanText(s?.heading, 140);
            const paragraphs = Array.isArray(s?.body)
              ? s.body.map((p) => cleanText(p, 2000)).filter(Boolean).slice(0, 20)
              : typeof s?.body === 'string'
                ? s.body
                    .split(/\n+/)
                    .map((p) => cleanText(p, 2000))
                    .filter(Boolean)
                    .slice(0, 20)
                : [];
            return { heading, body: paragraphs };
          })
          .filter((sec) => sec.heading && sec.body.length > 0)
      : [];

    if (!title || title.length < 5) {
      return NextResponse.json({ ok: false, message: 'Please provide an article title.' }, { status: 400 });
    }
    if (!excerpt || excerpt.length < 15) {
      return NextResponse.json({ ok: false, message: 'Please provide a concise article excerpt.' }, { status: 400 });
    }
    if (rawSections.length === 0) {
      return NextResponse.json(
        { ok: false, message: 'Please include at least one section with heading and body copy.' },
        { status: 400 }
      );
    }

    const now = new Date();
    const publishedAt = now.toLocaleDateString('en-US', { month: 'long', year: 'numeric' });
    const shortMonth = now.toLocaleDateString('en-US', { month: 'short', year: 'numeric' });

    const newArticle: Insight = {
      slug: slugifyTitle(title),
      title,
      excerpt,
      publishedAt,
      updatedLabel: `Published ${shortMonth}`,
      readTime,
      category,
      author: {
        name: session.name,
        role: session.role,
      },
      coverImage,
      keyTakeaways: rawTakeaways.length > 0 ? rawTakeaways : [excerpt],
      sections: rawSections,
      content: rawSections.flatMap((s) => s.body).slice(0, 4),
    };

    const saved = await savePublishedInsight(newArticle);
    revalidatePath('/insights');
    revalidatePath(`/insights/${saved.slug}`);
    revalidatePath('/sitemap.xml');

    return NextResponse.json({ ok: true, article: saved }, { status: 201 });
  } catch {
    return NextResponse.json({ ok: false, message: 'Invalid article payload.' }, { status: 400 });
  }
}
