import path from 'path';
import { CAMPAIGNS, type Campaign } from '@/data/campaigns';
import { readJsonStore, writeJsonStore } from './storage';

const CAMPAIGNS_REDIS_KEY = 'samne:published_campaigns_v1';
const STORE_PATH = path.join(process.cwd(), 'data', 'published-campaigns.json');
const SLUG_RE = /^[a-z0-9-]+$/;

interface CampaignsStoreState {
  added: Campaign[];
  deletedSlugs: string[];
}

const EMPTY_STORE: CampaignsStoreState = {
  added: [],
  deletedSlugs: [],
};

function normalizeStore(raw: unknown): CampaignsStoreState {
  if (!raw || typeof raw !== 'object') {
    return EMPTY_STORE;
  }

  const candidate = raw as { added?: unknown; deletedSlugs?: unknown };
  const added = Array.isArray(candidate.added)
    ? (candidate.added as Campaign[]).filter(
        (item) => item && typeof item.slug === 'string' && SLUG_RE.test(item.slug)
      )
    : [];
  const deletedSlugs = Array.isArray(candidate.deletedSlugs)
    ? candidate.deletedSlugs.filter(
        (slug): slug is string => typeof slug === 'string' && SLUG_RE.test(slug)
      )
    : [];

  return { added, deletedSlugs };
}

async function readCampaignsStore(): Promise<CampaignsStoreState> {
  const raw = await readJsonStore<unknown>(CAMPAIGNS_REDIS_KEY, STORE_PATH, EMPTY_STORE);
  return normalizeStore(raw);
}

async function writeCampaignsStore(state: CampaignsStoreState): Promise<void> {
  await writeJsonStore(CAMPAIGNS_REDIS_KEY, STORE_PATH, state);
}

export async function getAllCampaigns(): Promise<Campaign[]> {
  const state = await readCampaignsStore();
  const deleted = new Set(state.deletedSlugs);
  const customSlugs = new Set(state.added.map((c) => c.slug));

  const activeAdded = state.added.filter((c) => !deleted.has(c.slug));
  const activeSeeds = CAMPAIGNS.filter(
    (c) => !deleted.has(c.slug) && !customSlugs.has(c.slug)
  );

  return [...activeAdded, ...activeSeeds];
}

export async function getCampaignBySlug(slug: string): Promise<Campaign | undefined> {
  if (!SLUG_RE.test(slug)) return undefined;
  const all = await getAllCampaigns();
  return all.find((campaign) => campaign.slug === slug);
}

export function slugifyCampaignTitle(title: string): string {
  const base = title
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, '')
    .trim()
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '')
    .slice(0, 72);
  return base && SLUG_RE.test(base) ? base : `samne-campaign-${Date.now()}`;
}

export async function savePublishedCampaign(campaign: Campaign): Promise<Campaign> {
  const state = await readCampaignsStore();
  const active = await getAllCampaigns();
  const activeSlugs = new Set(active.map((item) => item.slug));

  let uniqueSlug = SLUG_RE.test(campaign.slug)
    ? campaign.slug
    : slugifyCampaignTitle(campaign.title);

  if (activeSlugs.has(uniqueSlug)) {
    uniqueSlug = `${uniqueSlug}-${Date.now().toString(36)}`;
  }

  const finalCampaign: Campaign = {
    ...campaign,
    slug: uniqueSlug,
    heroImage: campaign.heroImage,
    galleryImages:
      campaign.galleryImages.length > 0 ? campaign.galleryImages : [campaign.heroImage],
  };

  const nextState: CampaignsStoreState = {
    added: [finalCampaign, ...state.added.filter((item) => item.slug !== uniqueSlug)],
    deletedSlugs: state.deletedSlugs.filter((s) => s !== uniqueSlug),
  };

  await writeCampaignsStore(nextState);
  return finalCampaign;
}

export async function deletePublishedCampaign(slug: string): Promise<boolean> {
  if (!SLUG_RE.test(slug)) return false;

  const active = await getAllCampaigns();
  const exists = active.some((item) => item.slug === slug);
  if (!exists) return false;

  const state = await readCampaignsStore();
  const isSeed = CAMPAIGNS.some((item) => item.slug === slug);

  const nextAdded = state.added.filter((item) => item.slug !== slug);
  const nextDeleted = isSeed
    ? Array.from(new Set([...state.deletedSlugs, slug]))
    : state.deletedSlugs.filter((s) => s !== slug);

  await writeCampaignsStore({
    added: nextAdded,
    deletedSlugs: nextDeleted,
  });

  return true;
}
