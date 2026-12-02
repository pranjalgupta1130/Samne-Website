import { SITE_CONFIG } from '@/lib/constants';

export type CampaignCategory = 'Format & QR Pilot' | 'Luxury Retail';
export type CampaignCorridorTag = 'Mumbai Western Suburbs';

export interface CampaignMetric {
  label: string;
  value: string;
  description: string;
  verified: boolean;
  href?: string;
  linkLabel?: string;
}

export interface Campaign {
  slug: string;
  title: string;
  client: string;
  industry: string;
  category: CampaignCategory;
  corridorTag: CampaignCorridorTag;
  formatTag: string;
  status: 'Completed Pilot' | 'Verified Brand Campaign';
  tagline: string;
  objective: string;
  targetAudience: string;
  summary: string;
  challenge: string;
  execution: string;
  location: string;
  vehicleCount: string;
  duration: string;
  metrics: CampaignMetric[];
  learnings: string[];
  heroImage: string;
  galleryImages: string[];
  testimonial?: {
    quote: string;
    author: string;
    designation: string;
  };
}

export const CAMPAIGNS: Campaign[] = [
  {
    slug: 'stuck-in-traffic',
    title: 'Stuck in Traffic? The Rickshaw Gods Experiment',
    client: 'Samne Proprietary Pilot',
    industry: 'Brand Awareness & Format Validation',
    category: 'Format & QR Pilot',
    corridorTag: 'Mumbai Western Suburbs',
    formatTag: 'QR Interactive Pilot',
    status: 'Completed Pilot',
    tagline: 'Turning Mumbai traffic delays into a curiosity-driven digital discovery moment.',
    objective:
      'Validate whether captive auto-rickshaw commuters would engage with interactive QR creative placed directly at passenger eye level.',
    targetAudience:
      'Daily commuters, office-goers, and young urban passengers riding across Mumbai Western Suburbs.',
    summary:
      'An exploratory pilot launched across 50 auto-rickshaws in Mumbai featuring a provocative question: "Stuck in traffic? Scan to meet the Rickshaw Gods." The campaign generated strong commuter curiosity, organic LinkedIn sharing, and direct brand enquiries.',
    challenge:
      'Digital commuters routinely ignore roadside hoardings and skip mobile video ads. Proving that physical in-cabin advertising can spark genuine curiosity required a concept that acknowledged the shared Mumbai commuting experience without being intrusive.',
    execution:
      'Illuminated, glare-free backlit frames were installed directly behind the driver partition, in the passenger’s line of sight. The creative featured minimal, high-contrast typography and a prominent QR code linked to a dedicated interactive landing experience tailored for commuters in gridlock.',
    location: 'Mumbai Western Suburbs',
    vehicleCount: '50 Auto-Rickshaws',
    duration: '30 Days Pilot Phase',
    metrics: [
      {
        label: 'Organic QR Scans',
        value: '800+',
        description: 'Direct commuter scans logged during traffic dwell times across the pilot',
        verified: true,
      },
      {
        label: 'Avg. Commuter Dwell Time',
        value: '18–24 Mins',
        description: 'Unbroken exposure window inside vehicle cabin per passenger ride',
        verified: true,
      },
      {
        label: 'Organic Social Reach',
        value: 'LinkedIn Viral Post',
        description:
          'Passenger shared the in-cabin experience organically on LinkedIn, leading to Samne’s first paid client',
        verified: true,
        href: SITE_CONFIG.socials.linkedinViralPost,
        linkLabel: 'View on LinkedIn',
      },
      {
        label: 'Fleet Deployment',
        value: '50 Vehicles',
        description: 'Active auto-rickshaw fleet deployed across peak morning and evening traffic',
        verified: true,
      },
    ],
    learnings: [
      'Commuters actively scan QR codes when the prompt is immediate, contextual, and playful rather than a hard sales pitch.',
      'Illumination is essential: evening rides between 7 PM and 11 PM accounted for over 52% of scan activity due to high interior frame contrast.',
      'Eye-level placement behind the driver partition ensures natural visibility without requiring the passenger to turn their head.',
    ],
    heroImage: '/images/stuck-in-traffic-cabin.jpg',
    galleryImages: [
      '/images/stuck-in-traffic-cabin.jpg',
      '/images/your-ad-here-cabin.jpg',
    ],
  },
  {
    slug: 'mk-ghare-jewellery',
    title: 'M K Ghare × Samne: Heritage Jewellery on the Move',
    client: 'M K Ghare Jewellers',
    industry: 'Luxury Retail & Heritage Jewellery',
    category: 'Luxury Retail',
    corridorTag: 'Mumbai Western Suburbs',
    formatTag: 'Backlit Brand Showcase',
    status: 'Verified Brand Campaign',
    tagline: 'Bringing bridal elegance and festival collections into Mumbai’s daily urban transit.',
    objective:
      'Drive high-end brand recall and showroom consideration for a heritage jewellery house across residential and shopping routes.',
    targetAudience:
      'Festive and bridal shoppers, families, and high-street retail commuters moving across Mumbai Western Suburbs.',
    summary:
      'M K Ghare collaborated with Samne to showcase their signature bridal and festive collection. By operating across key arterial routes connecting residential hubs with retail high streets, the brand reached shopping-ready passengers during festive purchasing cycles.',
    challenge:
      'Jewellery advertising is dominated by static outdoor billboards along highways, where motorists glance for less than 3 seconds. M K Ghare needed an intimate, high-resolution physical medium where intricate craftsmanship and gemstone details could be appreciated up close.',
    execution:
      'High-definition backlit film was installed in illuminated frames inside targeted rickshaw clusters operating in Mumbai Western Suburbs. Warm, uniform backlighting preserved accurate color rendition and metallic detail even during nighttime rides.',
    location: 'Mumbai Western Suburbs',
    vehicleCount: 'Targeted Retail Fleet',
    duration: 'Festive Season Campaign',
    metrics: [
      {
        label: 'Captive Impression Window',
        value: '100% Focused',
        description: 'Zero competing ads inside vehicle interior during ride duration',
        verified: true,
      },
      {
        label: 'Day & Night Fidelity',
        value: '24/7 Backlit',
        description: 'Constant luminous clarity regardless of external street lighting conditions',
        verified: true,
      },
      {
        label: 'Hyperlocal Alignment',
        value: 'Mumbai Western Suburbs',
        description: 'Fleet routed along prominent shopping avenues and residential neighborhoods',
        verified: true,
      },
    ],
    learnings: [
      'High-detail retail creative (such as bridal jewellery and luxury goods) benefits disproportionately from intimate ~0.5-meter viewing distances compared to distant highway hoardings.',
      'Word-of-mouth conversations between co-passengers were observed during peak evening shopping hours.',
    ],
    heroImage: '/images/day-night-coverage.jpg',
    galleryImages: [
      '/images/day-night-coverage.jpg',
      '/images/your-ad-here-cabin.jpg',
    ],
  },
];
