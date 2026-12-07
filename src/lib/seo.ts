import type { Metadata } from 'next';
import { SITE_CONFIG } from './constants';
import type { FAQItem } from '@/data/faqs';
import type { Insight } from '@/data/insights';

const BASE_URL = (process.env.NEXT_PUBLIC_SITE_URL || 'https://samne.in').replace(/\/$/, '');
const DEFAULT_OG_IMAGE = `${BASE_URL}/images/stuck-in-traffic-cabin.jpg`;

/**
 * Safely serialize JSON-LD without allowing unescaped `<` tags inside `<script>`.
 */
export function serializeJsonLd(data: Record<string, unknown>): string {
  return JSON.stringify(data).replace(/</g, '\\u003c');
}

export function buildPageMetadata({
  title,
  description,
  path,
  absoluteTitle = false,
  image,
  type = 'website',
}: {
  title: string;
  description: string;
  path: string;
  absoluteTitle?: boolean;
  image?: string;
  type?: 'website' | 'article';
}): Metadata {
  const normalizedPath = path === '/' ? '' : path.replace(/\/$/, '');
  const canonicalUrl = `${BASE_URL}${normalizedPath}` || BASE_URL;
  const ogImage = image
    ? image.startsWith('http')
      ? image
      : `${BASE_URL}${image}`
    : DEFAULT_OG_IMAGE;

  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      type,
      locale: 'en_IN',
      url: canonicalUrl,
      title,
      description,
      siteName: SITE_CONFIG.name,
      images: [
        {
          url: ogImage,
          width: 867,
          height: 611,
          alt: `${SITE_CONFIG.name} inside-cabin illuminated auto-rickshaw frame in Mumbai`,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [ogImage],
    },
  };
}

export function getOrganizationJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': ['Organization', 'LocalBusiness'],
    name: SITE_CONFIG.name,
    legalName: SITE_CONFIG.legalName,
    url: BASE_URL,
    logo: `${BASE_URL}/icon.svg`,
    image: DEFAULT_OG_IMAGE,
    description: SITE_CONFIG.description,
    email: SITE_CONFIG.contactEmail,
    telephone: '+91-75066-98348',
    founder: {
      '@type': 'Person',
      name: SITE_CONFIG.founder,
    },
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Mumbai',
      addressRegion: 'Maharashtra',
      addressCountry: 'IN',
    },
    areaServed: [
      { '@type': 'Place', name: 'Bandra, Mumbai' },
      { '@type': 'Place', name: 'Khar, Mumbai' },
      { '@type': 'Place', name: 'Santacruz, Mumbai' },
      { '@type': 'Place', name: 'Andheri, Mumbai' },
      { '@type': 'Place', name: 'Mumbai Western Suburbs' },
    ],
    knowsAbout: [
      'Inside-cabin auto-rickshaw advertising',
      'Illuminated passenger-facing transit displays',
      'Hyperlocal Mumbai Western Suburbs advertising',
      'Geotagged campaign installation proof',
      'QR scan transit attribution',
    ],
    contactPoint: {
      '@type': 'ContactPoint',
      email: SITE_CONFIG.contactEmail,
      telephone: '+91-75066-98348',
      contactType: 'sales',
      areaServed: 'IN',
      availableLanguage: ['English', 'Hindi', 'Marathi'],
    },
    sameAs: [
      SITE_CONFIG.socials.linkedin,
      SITE_CONFIG.socials.instagram,
      SITE_CONFIG.socials.twitter,
    ],
  };
}

export function getWebsiteJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: SITE_CONFIG.name,
    url: BASE_URL,
    description: SITE_CONFIG.description,
    inLanguage: 'en-IN',
    publisher: {
      '@type': 'Organization',
      name: SITE_CONFIG.name,
      url: BASE_URL,
    },
  };
}

export function getServiceJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: 'Inside-Cabin Illuminated Auto-Rickshaw Advertising in Mumbai',
    serviceType: 'In-Cabin Transit Advertising',
    description:
      'Eye-level, illuminated inside-cabin passenger advertisement frames installed inside auto-rickshaws across Bandra, Khar, Santacruz, and Andheri (Mumbai Western Suburbs) with geotagged photo proof, live tracking, and QR scan telemetry. Does not use exterior transit wraps.',
    provider: {
      '@type': 'Organization',
      name: SITE_CONFIG.name,
      url: BASE_URL,
    },
    areaServed: ['Bandra', 'Khar', 'Santacruz', 'Andheri', 'Mumbai Western Suburbs'],
    offers: {
      '@type': 'Offer',
      availability: 'https://schema.org/InStock',
      url: `${BASE_URL}/brands`,
      description: '50-auto Starter Pilot, 100-auto High-Density Cluster, and custom Mumbai fleets.',
    },
  };
}

export function getArticleJsonLd(article: Insight) {
  const imageUrl = article.coverImage.startsWith('http')
    ? article.coverImage
    : `${BASE_URL}${article.coverImage}`;
  const parsedDate = Date.parse(article.publishedAt);
  const datePublished = Number.isNaN(parsedDate)
    ? '2026-12-01'
    : new Date(parsedDate).toISOString().split('T')[0];

  return {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: article.title,
    description: article.excerpt,
    image: [imageUrl],
    datePublished,
    dateModified: datePublished,
    author: {
      '@type': 'Person',
      name: article.author.name,
      jobTitle: article.author.role,
      worksFor: {
        '@type': 'Organization',
        name: SITE_CONFIG.name,
      },
    },
    publisher: {
      '@type': 'Organization',
      name: SITE_CONFIG.name,
      url: BASE_URL,
      logo: {
        '@type': 'ImageObject',
        url: `${BASE_URL}/icon.svg`,
      },
    },
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': `${BASE_URL}/insights/${article.slug}`,
    },
  };
}

export function getBreadcrumbJsonLd(items: Array<{ name: string; path: string }>) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.name,
      item: item.path === '/' ? BASE_URL : `${BASE_URL}${item.path}`,
    })),
  };
}

export function getFaqJsonLd(faqs: FAQItem[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  };
}
