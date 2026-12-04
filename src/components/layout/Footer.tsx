import React from 'react';
import Link from 'next/link';
import { ArrowUpRight, Mail, MapPin, MessageCircle, Phone, ShieldCheck } from 'lucide-react';
import { SITE_CONFIG, NAV_LINKS, CORRIDORS_MUMBAI } from '@/lib/constants';
import { SamneLogo } from '@/components/ui';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-samne-bg border-t border-samne-border text-samne-offwhite pt-16 pb-24 sm:pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Multi-Column Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8 pb-12 border-b border-samne-border/80">
          {/* Column 1: Brand & Value Summary (5 cols on lg) */}
          <div className="lg:col-span-5 space-y-4">
            <Link
              href="/"
              className="inline-flex items-center min-h-[44px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-samne-yellow rounded-md"
              aria-label="Samne Homepage"
            >
              <SamneLogo size="md" />
            </Link>

            <p className="text-body-md text-samne-yellow font-semibold">
              &ldquo;{SITE_CONFIG.tagline}&rdquo;
            </p>

            <p className="text-body-sm text-samne-muted max-w-sm leading-relaxed">
              Mumbai’s dedicated in-auto transit advertising medium. Eye-level, illuminated passenger-facing frames
              reaching captive daily commuters with 18–24 minute dwell times and geotagged proof of execution.
            </p>

            <div className="pt-2 flex items-center gap-2 text-body-xs text-samne-muted font-medium">
              <ShieldCheck className="w-4 h-4 text-samne-yellow shrink-0" />
              <span>Geotagged Photo Audits • Verified QR Telemetry</span>
            </div>
          </div>

          {/* Column 2: Product & Format (2 cols on lg) */}
          <div className="lg:col-span-2 space-y-3">
            <h2 className="text-body-xs font-semibold uppercase tracking-wider text-samne-yellow">
              Product & Format
            </h2>
            <ul className="space-y-2 text-body-sm">
              <li>
                <Link href="/format" className="text-samne-muted hover:text-samne-white transition-colors">
                  In-Auto Format
                </Link>
              </li>
              <li>
                <Link href="/campaigns" className="text-samne-muted hover:text-samne-white transition-colors">
                  Campaign Case Studies
                </Link>
              </li>
              <li>
                <Link href="/brands" className="text-samne-muted hover:text-samne-white transition-colors">
                  For Brand Advertisers
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-samne-muted hover:text-samne-white transition-colors">
                  Starter Pilot Packages
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Company & Insights (2 cols on lg) */}
          <div className="lg:col-span-2 space-y-3">
            <h2 className="text-body-xs font-semibold uppercase tracking-wider text-samne-yellow">
              Company & Media
            </h2>
            <ul className="space-y-2 text-body-sm">
              <li>
                <Link href="/about" className="text-samne-muted hover:text-samne-white transition-colors">
                  About Samne
                </Link>
              </li>
              <li>
                <Link href="/insights" className="text-samne-muted hover:text-samne-white transition-colors">
                  Insights & Research
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-samne-muted hover:text-samne-white transition-colors">
                  Book a Campaign
                </Link>
              </li>
              <li>
                <a
                  href={SITE_CONFIG.socials.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-samne-muted hover:text-samne-white transition-colors"
                >
                  <span>LinkedIn</span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-samne-yellow" />
                </a>
              </li>
            </ul>
          </div>

          {/* Column 4: Mumbai Corridors & B2B Contacts (3 cols on lg) */}
          <div className="lg:col-span-3 space-y-3">
            <h2 className="text-body-xs font-semibold uppercase tracking-wider text-samne-yellow">
              Mumbai Operations & B2B
            </h2>

            <div className="space-y-2 text-body-xs text-samne-muted">
              <div className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-samne-yellow shrink-0 mt-0.5" />
                <span>Mumbai Western Suburbs</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-samne-yellow shrink-0" />
                <a href={`mailto:${SITE_CONFIG.contactEmail}`} className="text-samne-offwhite hover:underline">
                  {SITE_CONFIG.contactEmail}
                </a>
              </div>
              <div className="flex items-center gap-2 pl-6">
                <a href={`mailto:${SITE_CONFIG.teamEmail}`} className="text-samne-offwhite hover:underline">
                  {SITE_CONFIG.teamEmail}
                </a>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-samne-yellow shrink-0" />
                <a
                  href={`tel:+${SITE_CONFIG.whatsappNumber}`}
                  className="text-samne-offwhite hover:underline inline-flex items-center min-h-[44px]"
                >
                  {SITE_CONFIG.phone}
                </a>
              </div>
              <div className="pt-1">
                <a
                  href={SITE_CONFIG.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 min-h-[44px] px-3.5 py-2 rounded-md bg-samne-dark border border-samne-border hover:border-samne-yellow text-samne-yellow hover:text-samne-yellowHover transition-colors font-semibold"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>WhatsApp Pilot Inquiry</span>
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar: Copyright & Legal */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-body-xs text-samne-muted">
          <p>© {currentYear} Samne (samne.in). All rights reserved. Built for Mumbai Transit Advertising.</p>

          <div className="flex flex-wrap items-center gap-6">
            <Link href="/privacy" className="hover:text-samne-white transition-colors min-h-[44px] inline-flex items-center">
              Privacy Policy
            </Link>
            <Link href="/terms" className="hover:text-samne-white transition-colors min-h-[44px] inline-flex items-center">
              Terms & Conditions
            </Link>
            <Link
              href="/login"
              className="text-samne-muted/70 hover:text-samne-yellow transition-colors min-h-[44px] inline-flex items-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-samne-yellow rounded px-1"
            >
              Official Login
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
