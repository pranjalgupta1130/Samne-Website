export type InsightCategory =
  | 'Commuter Psychology'
  | 'Hyperlocal Corridors'
  | 'Proof & Attribution'
  | 'Pilot Playbooks';

export interface InsightSection {
  heading: string;
  body: string[];
}

export interface Insight {
  slug: string;
  title: string;
  excerpt: string;
  publishedAt: string;
  updatedLabel: string;
  readTime: string;
  category: InsightCategory;
  author: {
    name: string;
    role: string;
  };
  coverImage: string;
  keyTakeaways: string[];
  sections: InsightSection[];
  content: string[];
}

export const INSIGHTS: Insight[] = [
  {
    slug: 'the-captive-dwell-time-advantage-in-transit-advertising',
    title: 'Why 18–24 Minutes Inside a Rickshaw Beats a 3-Second Billboard Glance',
    excerpt:
      'Roadside hoardings compete with traffic speed and street clutter. Inside a Mumbai auto-rickshaw, passengers sit half a meter from your message for the entire ride.',
    publishedAt: 'November 2026',
    updatedLabel: 'Updated Nov 2026',
    readTime: '4 min read',
    category: 'Commuter Psychology',
    author: {
      name: 'Dillan Kacheria',
      role: 'Founder, Samne',
    },
    coverImage: '/images/stuck-in-traffic-cabin.jpg',
    keyTakeaways: [
      'A typical Mumbai auto-rickshaw ride runs 18–24 minutes, creating an unbroken window where passengers are seated and facing forward.',
      'At ~0.5 meters viewing distance, passengers can comfortably read multi-line brand stories and scan QR codes.',
      'Zero competing banners inside the cabin eliminates the ad-blindness common on mobile feeds and crowded intersections.',
    ],
    sections: [
      {
        heading: 'The Speed Compression Problem in Traditional OOH',
        body: [
          'Traditional outdoor formats such as highway hoardings, bus shelters, and exterior rickshaw hoods rely on catching someone while they are moving. In Mumbai traffic, a commuter’s eyes stay on the road or their phone, leaving barely two or three seconds to register a headline.',
          'Because the viewing window is so brief, advertisers are forced to shrink their message down to three words and a logo. Anything more nuanced gets missed completely.',
        ],
      },
      {
        heading: 'What Changes When the Frame Moves Inside',
        body: [
          'Inside the passenger cabin, the physical context flips. The commuter is seated, off their feet, and facing the partition directly ahead. There are no adjacent competing posters fighting for attention.',
          'When an illuminated frame sits cleanly at eye level, it does not need to shout. Over an 18–24 minute trip across Mumbai Western Suburbs, riders naturally read the message, notice fine product details, and often talk about it with co-passengers.',
        ],
      },
      {
        heading: 'Turning Idle Traffic Time into Curiosity',
        body: [
          'During Samne’s 50-auto "Stuck in Traffic?" pilot, commuters scanned an in-cabin QR code over 800 times, not because of an aggressive discount, but because a clear, playful prompt met them right when their phone was already in their hand.',
        ],
      },
    ],
    content: [
      'Traditional outdoor formats rely on catching someone while they are moving, leaving barely two or three seconds to register a headline.',
      'Inside the passenger cabin, the commuter sits quietly for 18–24 minutes facing an illuminated frame at ~0.5 meters with zero competing ads.',
      'During Samne’s 50-auto Stuck in Traffic pilot, commuters logged 800+ organic QR scans when a clear prompt met them during traffic pauses.',
    ],
  },
  {
    slug: 'hyperlocal-targeting-in-mumbai-street-level-precision',
    title: 'Mumbai Western Suburbs vs. Citywide Waste: Planning Hyperlocal Fleet Reach',
    excerpt:
      'Mumbai is a collection of distinct neighborhood micro-markets. Here is how corridor-level auto fleets reach local buyers without paying for irrelevant spillover.',
    publishedAt: 'October 2026',
    updatedLabel: 'Updated Oct 2026',
    readTime: '5 min read',
    category: 'Hyperlocal Corridors',
    author: {
      name: 'Samne Operations',
      role: 'Corridor Strategy',
    },
    coverImage: '/images/your-ad-here-cabin.jpg',
    keyTakeaways: [
      'Blanket citywide hoardings force local brands to pay for impressions outside their delivery or showroom catchment.',
      'Auto-rickshaws operate prominently across Mumbai Western Suburbs while continuing along onward routes.',
      'Deploying 50 or 100 autos across Mumbai Western Suburbs builds steady local frequency without wasted spillover.',
    ],
    sections: [
      {
        heading: 'Why Blanket Reach Hurts Neighborhood Brands',
        body: [
          'A boutique jewellery showroom or a neighborhood cafe in Mumbai Western Suburbs does not need impressions across distant expressways. Yet large static outdoor packages often lock budgets into single costly intersections or broad bundles.',
          'Digital geo-fencing helps, but rising mobile CPMs and instant scroll-past behavior make local brand recall hard to build on small screens alone.',
        ],
      },
      {
        heading: 'How Corridor Clustering Works on the Ground',
        body: [
          'Mumbai’s suburban auto-rickshaws naturally anchor across Mumbai Western Suburbs, linking residential neighborhoods with metro stations and commercial hubs while carrying commuters along onward routes.',
          'By deploying a focused cluster of 50 or 100 vehicles across Mumbai Western Suburbs, the same daily commuters encounter your brand repeatedly during their first-mile and last-mile trips.',
        ],
      },
      {
        heading: 'Matching Creative to the Neighborhood',
        body: [
          'Corridor targeting works best when the creative speaks directly to local context, whether that means naming nearby showroom locations as M K Ghare Jewellers did in the Western Suburbs, or linking a QR code to a neighborhood store offer.',
        ],
      },
    ],
    content: [
      'Mumbai is a collection of distinct micro-markets where citywide hoardings often waste budget outside a brand’s real catchment.',
      'Auto-rickshaws anchor around localized suburban stations, office hubs, and retail streets, allowing focused vehicle clusters to build steady local recall.',
      'Creative performs best when tailored directly to the neighborhood corridor and paired with clear next steps.',
    ],
  },
  {
    slug: 'geotagged-proof-and-qr-attribution-without-vanity-metrics',
    title: 'Geotagged Proof & QR Scans: Honest Measurement in Physical Transit Ads',
    excerpt:
      'Outdoor advertising often hides behind inflated traffic multipliers. Here is how Samne separates real physical verification from proxy guesswork.',
    publishedAt: 'October 2026',
    updatedLabel: 'Updated Oct 2026',
    readTime: '4 min read',
    category: 'Proof & Attribution',
    author: {
      name: 'Samne Field & Tech',
      role: 'Verification Standards',
    },
    coverImage: '/images/day-night-coverage.jpg',
    keyTakeaways: [
      'Every Samne installation is verified with timestamped, geotagged deployment photographs inside the vehicle.',
      'UTM-tagged QR codes measure direct commuter engagement and peak time windows such as evening rides between 7 PM and 11 PM.',
      'A QR scan is a verified interaction, not automatically a unique customer or sale; honest reporting keeps media decisions grounded.',
    ],
    sections: [
      {
        heading: 'The Problem With Inflated OOH Impressions',
        body: [
          'Too many outdoor media decks claim hundreds of thousands of "eyeballs" based on rough road traffic counts. Those numbers rarely prove whether a poster stayed clean, whether a light worked after dark, or whether anyone actually read the copy.',
        ],
      },
      {
        heading: 'Step 1: Geotagged Installation Proof',
        body: [
          'Accountability begins on the street. When Samne mounts backlit creatives inside a pilot fleet, our field operations team logs vehicle records and captures geotagged photographs of the lit frame inside the cabin.',
          'That gives brand teams concrete proof that the physical inventory is active on the agreed corridors.',
        ],
      },
      {
        heading: 'Step 2: What QR Telemetry Actually Tells You',
        body: [
          'When a campaign uses a UTM-tagged QR code, we track total scan activity and time-of-day patterns. In our Stuck in Traffic experiment, for instance, over 52% of scans happened between 7 PM and 11 PM, confirming how strongly edge-lit illumination drives nighttime legibility.',
          'Just as importantly, we never dress up raw QR scans as guaranteed sales or ROI. Combined with your own landing-page analytics, those scans give you clean, grounded signal.',
        ],
      },
    ],
    content: [
      'Traditional OOH often relies on rough traffic multipliers without proving physical maintenance or real commuter attention.',
      'Samne pairs geotagged photo audits of every installed cabin frame with transparent UTM QR scan logs.',
      'We keep measurement honest: reporting real scans and deployment records without dressing up raw clicks as guaranteed sales.',
    ],
  },
  {
    slug: 'structuring-a-50-auto-mumbai-western-suburbs-pilot-campaign',
    title: 'How to Structure a 50-Auto Mumbai Western Suburbs Pilot That Actually Teaches You Something',
    excerpt:
      'You do not need a massive annual retainer to test physical transit. A practical guide to sizing a 50-auto or 100-auto pilot, designing cabin creative, and evaluating results.',
    publishedAt: 'September 2026',
    updatedLabel: 'Updated Sep 2026',
    readTime: '5 min read',
    category: 'Pilot Playbooks',
    author: {
      name: 'Dillan Kacheria',
      role: 'Founder, Samne',
    },
    coverImage: '/images/your-ad-here-cabin.jpg',
    keyTakeaways: [
      'Starting with a 50-auto Starter Pilot lets growth teams validate creative and suburban route response without heavy upfront lock-ins.',
      'Scaling to a 100-auto High-Density Pilot doubles fleet density across Mumbai Western Suburbs for stronger commuter recall.',
      'Design for ~0.5m cabin sightlines: bold contrast, crisp typography, and one clear QR or recall action.',
    ],
    sections: [
      {
        heading: 'Why 50 Autos Is the Sweet Spot for a First Test',
        body: [
          'Testing 2 or 3 vehicles is too small to judge commuter patterns; committing to hundreds of vehicles before validating your creative is unnecessarily risky.',
          'A focused 30-day Starter Pilot across 50 auto-rickshaws concentrates presence across Mumbai Western Suburbs and onward routes, with 100-auto High-Density Pilots available for higher frequency.',
        ],
      },
      {
        heading: 'Designing Creative for Inside-Cabin Viewing',
        body: [
          'Because passengers sit roughly half a meter away, you can pair a sharp visual hook with a concise 1–2 sentence value proposition and a prominent QR code. Avoid cramming ten bullet points or tiny disclaimers onto the backlit film.',
          'High-contrast dark or clean off-white backgrounds hold up beautifully under both noon daylight diffusion and evening edge-lit backlighting.',
        ],
      },
      {
        heading: 'Evaluating What Success Looks Like After 30 Days',
        body: [
          'Review three concrete outputs at the end of the pilot: geotagged installation coverage across your target corridor, direct UTM QR scan volume and time-of-day distribution, and qualitative lift in local brand searches or store walk-ins.',
        ],
      },
    ],
    content: [
      'A focused 30-day Starter Pilot across 50 auto-rickshaws lets brands validate Mumbai Western Suburbs response without expensive long-term outdoor lock-ins.',
      'Creative designed for ~0.5m cabin sightlines works best with strong contrast, concise messaging, and a single clear QR action.',
      'After 30 days, review geotagged installation proof alongside UTM QR scan logs before scaling to 100-auto fleets.',
    ],
  },
];
