import { NextRequest, NextResponse } from 'next/server';
import { revalidatePath } from 'next/cache';
import { getVerifiedOfficialSession } from '@/lib/official-accounts';
import {
  getAllCampaigns,
  savePublishedCampaign,
  slugifyCampaignTitle,
} from '@/lib/campaigns-store';
import type {
  Campaign,
  CampaignCategory,
  CampaignCorridorTag,
  CampaignMetric,
} from '@/data/campaigns';

const VALID_CATEGORIES: CampaignCategory[] = ['Format & QR Pilot', 'Luxury Retail'];
const VALID_CORRIDORS: CampaignCorridorTag[] = ['Mumbai Western Suburbs'];
const VALID_STATUSES: Campaign['status'][] = ['Completed Pilot', 'Verified Brand Campaign'];
const DEFAULT_COVER = '/images/stuck-in-traffic-cabin.jpg';
const LOCAL_IMAGE_RE = /^\/images\/[a-zA-Z0-9._/-]+$/;

function cleanText(value: unknown, maxLen: number): string {
  if (typeof value !== 'string') return '';
  return value
    .replace(/<[^>]*>/g, '')
    .replace(/[\x00-\x08\x0B\x0C\x0E-\x1F\x7F]/g, ' ')
    .trim()
    .slice(0, maxLen);
}

function validateCoverImage(rawInput: unknown): { ok: true; value: string } | { ok: false } {
  const raw = cleanText(rawInput, 300);
  if (!raw) {
    return { ok: true, value: DEFAULT_COVER };
  }
  if (raw.startsWith('/images/')) {
    if (!raw.includes('..') && LOCAL_IMAGE_RE.test(raw)) {
      return { ok: true, value: raw };
    }
    return { ok: false };
  }
  try {
    const parsed = new URL(raw);
    if (parsed.protocol === 'https:' && !/\s/.test(raw)) {
      return { ok: true, value: parsed.toString() };
    }
  } catch {
    return { ok: false };
  }
  return { ok: false };
}

export async function GET() {
  const campaigns = await getAllCampaigns();
  return NextResponse.json({ ok: true, campaigns });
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
      client?: unknown;
      industry?: unknown;
      category?: unknown;
      corridorTag?: unknown;
      formatTag?: unknown;
      status?: unknown;
      tagline?: unknown;
      objective?: unknown;
      targetAudience?: unknown;
      summary?: unknown;
      challenge?: unknown;
      execution?: unknown;
      location?: unknown;
      vehicleCount?: unknown;
      duration?: unknown;
      coverImage?: unknown;
      heroImage?: unknown;
      metrics?: unknown;
      learnings?: unknown;
    };

    const title = cleanText(body.title, 180);
    const client = cleanText(body.client, 120);
    const industry = cleanText(body.industry, 100) || 'In-Auto Transit Campaign';
    const categoryRaw = cleanText(body.category, 60) as CampaignCategory;
    const category = VALID_CATEGORIES.includes(categoryRaw) ? categoryRaw : 'Format & QR Pilot';
    const corridorRaw = cleanText(body.corridorTag, 60) as CampaignCorridorTag;
    const corridorTag = VALID_CORRIDORS.includes(corridorRaw)
      ? corridorRaw
      : 'Mumbai Western Suburbs';
    const formatTag = cleanText(body.formatTag, 80) || 'Illuminated In-Cabin Frame';
    const statusRaw = cleanText(body.status, 60) as Campaign['status'];
    const status = VALID_STATUSES.includes(statusRaw) ? statusRaw : 'Verified Brand Campaign';
    const summary = cleanText(body.summary, 600);
    const tagline = cleanText(body.tagline, 240) || summary.slice(0, 140);
    const objective =
      cleanText(body.objective, 400) ||
      'Deliver high-recall inside-cabin commuter impressions across Mumbai Western Suburbs.';
    const targetAudience =
      cleanText(body.targetAudience, 300) ||
      'Daily auto-rickshaw commuters across Bandra, Khar, Santacruz, and Andheri.';
    const challenge =
      cleanText(body.challenge, 800) ||
      'Capturing sustained commuter attention in dense Mumbai corridors without outdoor clutter.';
    const execution =
      cleanText(body.execution, 800) ||
      'Installed illuminated passenger-facing frames behind the driver partition with geotagged verification.';
    const location = cleanText(body.location, 100) || 'Mumbai Western Suburbs';
    const vehicleCount = cleanText(body.vehicleCount, 60) || '50 Auto-Rickshaws';
    const duration = cleanText(body.duration, 60) || '30 Days';

    const coverResult = validateCoverImage(body.coverImage ?? body.heroImage);
    if (!coverResult.ok) {
      return NextResponse.json(
        {
          ok: false,
          message: 'Invalid cover image. Use a local /images/ asset or a valid https:// URL.',
        },
        { status: 400 }
      );
    }

    if (!title || title.length < 4) {
      return NextResponse.json(
        { ok: false, message: 'Please provide a case study title (minimum 4 characters).' },
        { status: 400 }
      );
    }
    if (!client || client.length < 2) {
      return NextResponse.json(
        { ok: false, message: 'Please provide the client or brand name.' },
        { status: 400 }
      );
    }
    if (!summary || summary.length < 15) {
      return NextResponse.json(
        { ok: false, message: 'Please provide a concise campaign summary (minimum 15 characters).' },
        { status: 400 }
      );
    }

    const rawMetrics: CampaignMetric[] = Array.isArray(body.metrics)
      ? body.metrics
          .slice(0, 6)
          .map((item) => {
            const m = item as { label?: unknown; value?: unknown; description?: unknown };
            const label = cleanText(m?.label, 80);
            const value = cleanText(m?.value, 60);
            const description =
              cleanText(m?.description, 220) || 'Verified inside-cabin campaign metric';
            return { label, value, description, verified: true };
          })
          .filter((m) => m.label && m.value)
      : [];

    const metrics: CampaignMetric[] =
      rawMetrics.length > 0
        ? rawMetrics
        : [
            {
              label: 'Fleet Deployed',
              value: vehicleCount,
              description: `Active illuminated cabin frames across ${location}`,
              verified: true,
            },
            {
              label: 'Campaign Duration',
              value: duration,
              description: 'Continuous day and evening passenger visibility window',
              verified: true,
            },
          ];

    const rawLearnings = Array.isArray(body.learnings)
      ? body.learnings.map((item) => cleanText(item, 280)).filter(Boolean).slice(0, 10)
      : [];
    const learnings = rawLearnings.length > 0 ? rawLearnings : [summary];

    const newCampaign: Campaign = {
      slug: slugifyCampaignTitle(title),
      title,
      client,
      industry,
      category,
      corridorTag,
      formatTag,
      status,
      tagline,
      objective,
      targetAudience,
      summary,
      challenge,
      execution,
      location,
      vehicleCount,
      duration,
      metrics,
      learnings,
      heroImage: coverResult.value,
      galleryImages: [coverResult.value],
    };

    const saved = await savePublishedCampaign(newCampaign);

    revalidatePath('/');
    revalidatePath('/campaigns');
    revalidatePath(`/campaigns/${saved.slug}`);
    revalidatePath('/sitemap.xml');

    return NextResponse.json({ ok: true, campaign: saved }, { status: 201 });
  } catch {
    return NextResponse.json({ ok: false, message: 'Invalid case study payload.' }, { status: 400 });
  }
}
