'use client';

import React, { useState } from 'react';
import { ArrowRight, Camera, CheckCircle2, FileText, Mail, QrCode, ShieldCheck } from 'lucide-react';
import { Badge, Button, Card, IconBox, Input } from '@/components/ui';
import { SITE_CONFIG } from '@/lib/constants';

const PROOF_ITEMS = [
  {
    icon: Camera,
    title: 'Geotagged Installation Photos',
    description:
      'Every installed frame is photographed inside the vehicle with timestamp and GPS location metadata before your pilot goes live.',
  },
  {
    icon: QrCode,
    title: 'Direct QR Scan Telemetry',
    description:
      'Campaigns running interactive landing pages use UTM-tagged QR codes to track real commuter scans by timestamp and corridor cluster.',
  },
  {
    icon: ShieldCheck,
    title: 'Transparent Post-Pilot Wrap-Up',
    description:
      'Receive verified fleet deployment records and actual observed engagement data, never inflated reach multipliers or guesswork.',
  },
];

export function VerificationAndMediaKit() {
  const [brandName, setBrandName] = useState('');
  const [workEmail, setWorkEmail] = useState('');
  const [brandError, setBrandError] = useState('');
  const [emailError, setEmailError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleMediaKitSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    let hasError = false;

    if (!brandName.trim()) {
      setBrandError('Please enter your brand or agency name.');
      hasError = true;
    } else {
      setBrandError('');
    }

    if (!workEmail.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(workEmail.trim())) {
      setEmailError('Please enter a valid business email address.');
      hasError = true;
    } else {
      setEmailError('');
    }

    if (!hasError) {
      setSubmitted(true);
    }
  };

  return (
    <section className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left: Proof & Accountability (7 cols) */}
        <div className="lg:col-span-7 space-y-6">
          <div className="space-y-3">
            <Badge variant="yellow" size="sm" dot>
              Accountability Standard
            </Badge>
            <h2 className="text-heading-h1 font-bold text-samne-white">
              How we verify every <span className="text-samne-yellow">rupee deployed</span>
            </h2>
            <p className="text-body-md text-samne-muted leading-relaxed">
              Transit OOH often suffers from opaque reporting. Samne anchors every pilot around physical proof and honest telemetry so brand teams know exactly what ran on Mumbai roads.
            </p>
          </div>

          <div className="space-y-4">
            {PROOF_ITEMS.map((item) => {
              const Icon = item.icon;
              return (
                <Card key={item.title} variant="feature" className="p-5 sm:p-6 flex items-start gap-4">
                  <IconBox size="md" variant="yellow">
                    <Icon className="w-5 h-5" aria-hidden="true" />
                  </IconBox>
                  <div className="space-y-1">
                    <h3 className="text-heading-h4 font-bold text-samne-white">{item.title}</h3>
                    <p className="text-body-sm text-samne-muted leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </Card>
              );
            })}
          </div>
        </div>

        {/* Right: Media Kit / Campaign Deck Request Block (5 cols) */}
        <div className="lg:col-span-5">
          <Card variant="dark" glowing className="p-6 sm:p-8 space-y-6">
            <div className="flex items-start justify-between gap-4 border-b border-samne-border pb-5">
              <div className="space-y-1.5">
                <Badge variant="yellow" size="sm">
                  B2B Media Kit
                </Badge>
                <h3 className="text-heading-h3 font-bold text-samne-white">
                  Request Samne Campaign Deck
                </h3>
                <p className="text-body-xs text-samne-muted leading-relaxed">
                  Get creative print specs, corridor coverage notes, and pilot rollout timelines for internal media-plan approvals.
                </p>
              </div>
              <IconBox size="md" variant="dark">
                <FileText className="w-5 h-5 text-samne-yellow" aria-hidden="true" />
              </IconBox>
            </div>

            {submitted ? (
              <div className="rounded-xl bg-samne-yellowLight/40 border border-samne-yellow/50 p-5 space-y-4">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-samne-yellow shrink-0 mt-0.5" aria-hidden="true" />
                  <div className="space-y-1">
                    <p className="text-body-sm font-bold text-samne-white">
                      Media Kit Request Prepared for {brandName}
                    </p>
                    <p className="text-body-xs text-samne-offwhite leading-relaxed">
                      Click below to email our team directly or continue to the full pilot planner so we can send the deck to <span className="text-samne-yellow font-semibold">{workEmail}</span>.
                    </p>
                  </div>
                </div>

                <div className="flex flex-col gap-2.5">
                  <Button
                    href={`mailto:${SITE_CONFIG.contactEmail}?subject=${encodeURIComponent(`Samne Media Kit Request: ${brandName}`)}&body=${encodeURIComponent(`Hi Samne team,\n\nPlease share the campaign media kit and corridor deck with ${brandName} (${workEmail}).`)}`}
                    external
                    variant="primary"
                    size="md"
                    fullWidth
                    iconLeft={<Mail className="w-4 h-4" />}
                  >
                    Send Deck Request via Email
                  </Button>
                  <Button
                    href={`/contact?request=media-kit&brand=${encodeURIComponent(brandName)}&email=${encodeURIComponent(workEmail)}`}
                    variant="outline"
                    size="md"
                    fullWidth
                    iconRight={<ArrowRight className="w-4 h-4" />}
                  >
                    Open Full Pilot Planner
                  </Button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleMediaKitSubmit} noValidate className="space-y-4">
                <Input
                  label="Brand or Agency Name"
                  placeholder="e.g. Nykaa, Zepto, Madison Media"
                  value={brandName}
                  onChange={(e) => {
                    setBrandName(e.target.value);
                    if (brandError) setBrandError('');
                  }}
                  error={brandError || undefined}
                  required
                />
                <Input
                  label="Work Email"
                  type="email"
                  placeholder="name@company.com"
                  value={workEmail}
                  onChange={(e) => {
                    setWorkEmail(e.target.value);
                    if (emailError) setEmailError('');
                  }}
                  error={emailError || undefined}
                  required
                />

                <div className="space-y-2.5 pt-2">
                  <Button type="submit" variant="primary" size="lg" fullWidth>
                    Prepare Media Kit Request
                  </Button>
                  <Button
                    href="/contact?request=media-kit"
                    variant="outline"
                    size="md"
                    fullWidth
                    iconRight={<ArrowRight className="w-4 h-4" />}
                  >
                    Go Directly to Campaign Planner
                  </Button>
                </div>
              </form>
            )}
          </Card>
        </div>
      </div>
    </section>
  );
}
