'use client';

import React, { useState } from 'react';
import { Check, Copy, Mail, MapPin, MessageCircle, Phone, ShieldCheck } from 'lucide-react';
import { Card } from '@/components/ui';
import { SITE_CONFIG } from '@/lib/constants';

const NEXT_STEPS = [
  {
    step: '1',
    title: 'Corridor & Scope Walkthrough',
    detail: 'We review your target neighborhoods, creative readiness, and 25–50 auto cluster availability.',
  },
  {
    step: '2',
    title: 'Print & Geotagged Proof',
    detail: 'Once artwork is finalized, frames are mounted and photographed inside active Mumbai autos with GPS proof.',
  },
  {
    step: '3',
    title: 'QR Telemetry Wrap-Up',
    detail: 'Track scan timestamps across peak hours and receive clean, grounded post-pilot reporting.',
  },
];

export function DirectChannels() {
  const [copiedEmail, setCopiedEmail] = useState<string | null>(null);

  const handleCopyEmail = async (email: string) => {
    try {
      await navigator.clipboard.writeText(email);
      setCopiedEmail(email);
      setTimeout(() => setCopiedEmail(null), 2000);
    } catch {
      // Clipboard API fallback not needed; mailto link remains active
    }
  };

  return (
    <div className="space-y-6">
      <Card variant="dark" className="p-6 space-y-5">
        <div className="space-y-1">
          <span className="text-body-xs font-semibold uppercase tracking-wider text-samne-yellow">
            Direct B2B Channels
          </span>
          <h3 className="text-heading-h3 font-bold text-samne-white">
            {SITE_CONFIG.founder}, {SITE_CONFIG.founderTitle}
          </h3>
          <p className="text-body-xs text-samne-muted">
            Reach our Mumbai founder & operations team directly
          </p>
        </div>

        <div className="space-y-3">
          {[SITE_CONFIG.contactEmail, SITE_CONFIG.teamEmail].map((email) => {
            const isCopied = copiedEmail === email;
            return (
              <div
                key={email}
                className="flex items-center justify-between gap-2 rounded-lg bg-samne-card border border-samne-border px-3.5 py-2"
              >
                <a
                  href={`mailto:${email}`}
                  className="inline-flex items-center gap-2 text-body-sm font-semibold text-samne-offwhite hover:text-samne-yellow transition-colors min-h-[44px] truncate focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-samne-yellow rounded"
                >
                  <Mail className="w-4 h-4 text-samne-yellow shrink-0" aria-hidden="true" />
                  <span className="truncate">{email}</span>
                </a>
                <button
                  type="button"
                  onClick={() => handleCopyEmail(email)}
                  aria-label={`Copy ${email}`}
                  className="min-h-[44px] min-w-[44px] inline-flex items-center justify-center rounded-md border border-samne-border bg-samne-dark text-samne-muted hover:text-samne-yellow hover:border-samne-yellow transition-colors shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-samne-yellow"
                >
                  {isCopied ? (
                    <Check className="w-4 h-4 text-samne-yellow" aria-hidden="true" />
                  ) : (
                    <Copy className="w-4 h-4" aria-hidden="true" />
                  )}
                </button>
              </div>
            );
          })}

          <a
            href={SITE_CONFIG.whatsappDirectUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-between gap-2 rounded-lg bg-samne-card border border-samne-border px-3.5 py-2 text-body-sm font-semibold text-samne-offwhite hover:text-samne-yellow hover:border-samne-yellow/60 transition-colors min-h-[44px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-samne-yellow"
          >
            <span className="inline-flex items-center gap-2">
              <Phone className="w-4 h-4 text-samne-yellow shrink-0" aria-hidden="true" />
              <span>{SITE_CONFIG.phone}</span>
            </span>
            <span className="text-body-xs font-medium text-samne-muted">WhatsApp / Call</span>
          </a>

          <a
            href={`tel:+${SITE_CONFIG.whatsappNumber}`}
            className="flex items-center justify-between gap-2 rounded-lg bg-samne-card border border-samne-border px-3.5 py-2 text-body-xs font-semibold text-samne-muted hover:text-samne-yellow hover:border-samne-yellow/60 transition-colors min-h-[44px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-samne-yellow"
          >
            <span>Call {SITE_CONFIG.phone}</span>
            <span className="text-samne-yellow">Direct Phone</span>
          </a>

          <a
            href={SITE_CONFIG.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full min-h-[44px] inline-flex items-center justify-center gap-2 rounded-lg bg-samne-dark border border-samne-yellow/50 hover:border-samne-yellow px-4 py-2.5 text-body-sm font-bold text-samne-yellow transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-samne-yellow"
          >
            <MessageCircle className="w-4 h-4" aria-hidden="true" />
            <span>Message on WhatsApp ({SITE_CONFIG.phone})</span>
          </a>
        </div>

        <div className="pt-3 border-t border-samne-border/70 flex items-start gap-2.5 text-body-xs text-samne-muted">
          <MapPin className="w-4 h-4 text-samne-yellow shrink-0 mt-0.5" aria-hidden="true" />
          <span>
            Active operations across Mumbai Western Suburbs.
          </span>
        </div>
      </Card>

      <Card variant="dark" className="p-6 space-y-4">
        <div className="flex items-center gap-2 text-body-xs font-semibold uppercase tracking-wider text-samne-yellow">
          <ShieldCheck className="w-4 h-4" aria-hidden="true" />
          <span>What Happens Next</span>
        </div>

        <ol className="space-y-3.5">
          {NEXT_STEPS.map((item) => (
            <li key={item.step} className="flex items-start gap-3">
              <span className="w-6 h-6 rounded-full bg-samne-yellowLight border border-samne-yellow/40 text-samne-yellow text-xs font-bold inline-flex items-center justify-center shrink-0 mt-0.5">
                {item.step}
              </span>
              <div>
                <p className="text-body-sm font-bold text-samne-white">{item.title}</p>
                <p className="text-body-xs text-samne-muted leading-relaxed mt-0.5">{item.detail}</p>
              </div>
            </li>
          ))}
        </ol>
      </Card>
    </div>
  );
}
