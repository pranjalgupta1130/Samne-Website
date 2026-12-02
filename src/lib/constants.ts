export const SITE_CONFIG = {
  name: 'Samne',
  legalName: 'Samne Technologies',
  tagline: 'Your brand. Inside every rickshaw ride.',
  description:
    'Transforming Mumbai auto-rickshaws into high-impact, passenger-facing illuminated advertising spaces. Reach captive urban commuters across Mumbai Western Suburbs with verified dwell time and geotagged photo proof.',
  url: 'https://www.samne.in',
  contactEmail: 'dillan@samne.in',
  teamEmail: 'pranjal@samne.in',
  founderEmail: 'dillan@samne.in',
  phone: '+91 75066 98348',
  whatsappNumber: '917506698348',
  whatsappDirectUrl: 'https://wa.me/917506698348',
  whatsappStaticMessage:
    'Hi Samne team, I would like to know more about inside-rickshaw advertising in Mumbai Western Suburbs.',
  whatsappUrl:
    'https://wa.me/917506698348?text=Hi%20Samne%20team%2C%20I%20would%20like%20to%20know%20more%20about%20inside-rickshaw%20advertising%20in%20Mumbai%20Western%20Suburbs.',
  location: 'Mumbai, Maharashtra, India',
  founder: 'Dillan Kacheria',
  founderTitle: 'Founder, Samne',
  socials: {
    linkedin: 'https://www.linkedin.com/company/samne/',
    linkedinViralPost:
      process.env.NEXT_PUBLIC_LINKEDIN_POST_URL || 'https://www.linkedin.com/company/samne/',
    instagram: 'https://www.instagram.com/samne.in',
    twitter: 'https://twitter.com/samne_in',
  },
  pilotHighlight: {
    price: 'Pilot-Ready Fleets',
    vehicles: '50 & 100 Auto Clusters',
    duration: '30 Days Pilot Phase',
    features: [
      'Illuminated Eye-Level Frames',
      'Geotagged Photo Proof',
      'Real-Time QR Telemetry',
      'Mumbai Western Suburbs',
    ],
  },
};

export const NAV_LINKS = [
  { name: 'Format', href: '/format' },
  { name: 'Campaigns', href: '/campaigns' },
  { name: 'For Brands', href: '/brands' },
  { name: 'About', href: '/about' },
  { name: 'Insights', href: '/insights' },
  { name: 'Contact', href: '/contact' },
];

export const CORRIDOR_COVERAGE_LABEL = 'Mumbai Western Suburbs';

export const CORRIDORS_MUMBAI = [
  { name: 'Mumbai Western Suburbs Core', tier: 'High-Street Retail, Dining & Residential' },
  { name: 'Suburban Commercial Arterials', tier: 'Daily Office & Metro Commuters' },
  { name: 'Onward Transit Routes', tier: 'Natural Citywide Flow Beyond Primary Hubs' },
];

export type PilotTierKey = 'starter-50' | 'high-density-100' | 'custom';

export interface PilotTierConfig {
  id: PilotTierKey;
  name: string;
  label: string;
  badge: string;
  autos: number | null;
  autosLabel: string;
  ratePerAutoPerMonth: number | null;
  monthlyTotal: number | null;
  rateNote: string;
  summary: string;
  highlights: string[];
}

export const PILOT_TIERS: Record<PilotTierKey, PilotTierConfig> = {
  'starter-50': {
    id: 'starter-50',
    name: 'Starter Pilot',
    label: 'Starter Pilot (50 Autos)',
    badge: 'Starter Pilot',
    autos: 50,
    autosLabel: '50 Auto-Rickshaws',
    ratePerAutoPerMonth: 1500,
    monthlyTotal: 75000,
    rateNote: '50 illuminated in-cabin frames',
    summary:
      'Focused 50-auto deployment across Mumbai Western Suburbs with backlit printing, installation, geotagged photo proof, and QR tracking.',
    highlights: [
      '50 illuminated passenger-facing frames',
      'Backlit print production & installation included',
      'Geotagged deployment proof & QR scan tracking',
      'Strong reach across Mumbai Western Suburbs',
    ],
  },
  'high-density-100': {
    id: 'high-density-100',
    name: 'High-Density Pilot',
    label: 'High-Density Pilot (100 Autos)',
    badge: 'High-Density Pilot',
    autos: 100,
    autosLabel: '100 Auto-Rickshaws',
    ratePerAutoPerMonth: 1400,
    monthlyTotal: 140000,
    rateNote: '100 illuminated in-cabin frames',
    summary:
      'Double the fleet density across Mumbai Western Suburbs and onward routes for high repeat commuter recall.',
    highlights: [
      '100 illuminated frames across active suburban fleets',
      'Higher commuter repeat frequency during peak traffic',
      'Full geotagged audits & time-of-day QR telemetry',
      'Volume fleet efficiency for multi-week bursts',
    ],
  },
  custom: {
    id: 'custom',
    name: 'Custom Pilot',
    label: 'Custom Pilot',
    badge: 'Custom Pilot',
    autos: null,
    autosLabel: 'Custom Fleet (Discuss with Team)',
    ratePerAutoPerMonth: null,
    monthlyTotal: null,
    rateNote: 'Tailored to campaign scope',
    summary:
      'Discuss custom fleet requirements, extended rollouts, or bespoke creative schedules directly with our Mumbai team.',
    highlights: [
      'Tailored deployment scoped directly with Dillan & team',
      'Creative consultation for ~0.5m cabin sightlines',
      'Dedicated fleet verification & mid-campaign support',
      'Custom duration and launch scheduling',
    ],
  },
};

export const CAMPAIGN_DURATIONS = [
  { months: 1, label: '1 Month (30 Days)' },
  { months: 2, label: '2 Months (60 Days)' },
  { months: 3, label: '3 Months (90 Days)' },
] as const;

export function formatInr(amount: number): string {
  return `₹${amount.toLocaleString('en-IN')}`;
}

export function calculatePilotQuote(tierKey: PilotTierKey, months: number) {
  const tier = PILOT_TIERS[tierKey];
  const safeMonths = months >= 1 && months <= 12 ? months : 1;
  if (tier.monthlyTotal === null || tier.ratePerAutoPerMonth === null || tier.autos === null) {
    return {
      tier,
      months: safeMonths,
      totalAmount: null,
      formattedTotal: 'Custom Quote',
      formattedMonthly: 'Custom Quote',
      breakdownText: 'Custom fleet requirements discussed directly with team',
    };
  }
  const totalAmount = tier.monthlyTotal * safeMonths;
  return {
    tier,
    months: safeMonths,
    totalAmount,
    formattedTotal: formatInr(totalAmount),
    formattedMonthly: `${formatInr(tier.monthlyTotal)} / month`,
    breakdownText: `${tier.autos} autos × ${formatInr(tier.ratePerAutoPerMonth)}/auto/mo × ${safeMonths} mo`,
  };
}
