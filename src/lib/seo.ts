import type { Metadata } from 'next';
import { SITE_CONFIG } from './constants';
import type { FAQItem } from '@/data/faqs';
import type { Insight } from '@/data/insights';

const BASE_URL = (process.env.NEXT_PUBLIC_SITE_URL || 'https://samne.in').replace(/\/$/, '');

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
}: {
  title: string;
  description: string;
  path: string;
  absoluteTitle?: boolean;
}): Metadata {
  const canonicalUrl = `${BASE_URL}${path === '/' ? '' : path}` || BASE_URL;
  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: {
      canonical: path,
    },
    openGraph: {
      type: 'website',
      locale: 'en_IN',
      url: canonicalUrl,
      title,
      description,
      siteName: SITE_CONFIG.name,
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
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
    areaServed: 'Mumbai Western Suburbs, Mumbai, Maharashtra, India',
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

export function getArticleJsonLd(article: Insight) {
  const imageUrl = article.coverImage.startsWith('http')
    ? article.coverImage
    : `${BASE_URL}${article.coverImage}`;
  const parsedDate = Date.parse(article.publishedAt);
  const datePublished = Number.isNaN(parsedDate)
    ? new Date().toISOString().split('T')[0]
    : new Date(parsedDate).toISOString().split('T')[0];

  return {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: article.title,
    description: article.excerpt,
    image: [imageUrl],
    datePublished,
    author: {
      '@type': 'Person',
      name: article.author.name,
    },
    publisher: {
      '@type': 'Organization',
      name: SITE_CONFIG.name,
      url: BASE_URL,
    },
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': `${BASE_URL}/insights/${article.slug}`,
    },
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
