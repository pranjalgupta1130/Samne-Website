import React from 'react';
import { Eye, Lightbulb, Shield, Minimize2, Check, X } from 'lucide-react';
import { Badge, Card, IconBox, SectionHeading } from '@/components/ui';

const ARCHITECTURE_PILLARS = [
  {
    icon: Eye,
    title: 'Eye-Level Passenger Placement',
    description:
      'Positioned directly on the interior partition facing seated commuters. Passengers naturally look straight ahead throughout the ride without turning their heads.',
  },
  {
    icon: Lightbulb,
    title: 'Crisp Edge-Lit Illumination',
    description:
      'Low-voltage backlit diffusion draws power cleanly from the vehicle auxiliary system, keeping artwork sharp in daytime glare and luminous after dusk.',
  },
  {
    icon: Shield,
    title: 'Weather-Protected Creative Insert',
    description:
      'Backlit print films sit inside a protective housing shielded from Mumbai monsoon rain, road mud, and external scuffing that quickly degrade exterior stickers.',
  },
  {
    icon: Minimize2,
    title: 'Non-Intrusive Cabin Fit',
    description:
      'Slim, flush-mounted construction preserves passenger legroom, headroom, and driver sightlines while giving your brand 100% share of voice inside the vehicle.',
  },
];

const INTERIOR_VS_EXTERIOR = [
  {
    aspect: 'Audience Position',
    samne: 'Seated passenger inside the cabin (~0.5m distance)',
    exterior: 'Passing motorists & pedestrians in moving traffic',
  },
  {
    aspect: 'Exposure Duration',
    samne: '18–24 minutes uninterrupted ride dwell time',
    exterior: '2–5 seconds fleeting glance between vehicles',
  },
  {
    aspect: 'Nighttime Visibility',
    samne: 'Self-illuminated edge-lit frame inside cabin',
    exterior: 'Dependent on streetlamps and trailing headlights',
  },
  {
    aspect: 'QR & Copy Readability',
    samne: 'Effortless close-range scan and multi-line story',
    exterior: 'Unsafe or impossible for moving motorists to scan',
  },
  {
    aspect: 'Monsoon & Dust Resilience',
    samne: 'Enclosed interior print stays clean throughout pilot',
    exterior: 'Exposed directly to rain, mud splashes, and sun fade',
  },
];

export function FormatArchitecture() {
  return (
    <section className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-16">
      <div className="space-y-10">
        <SectionHeading
          eyebrow="Format Architecture"
          title="Engineered for inside-cabin clarity"
          highlightedText="inside-cabin clarity"
          description="Every element of Samne’s hardware is purposefully built around the real conditions of Mumbai auto-rickshaw commuting."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {ARCHITECTURE_PILLARS.map((pillar) => {
            const Icon = pillar.icon;
            return (
              <Card key={pillar.title} variant="feature" className="flex flex-col sm:flex-row items-start gap-5">
                <IconBox size="lg" variant="yellow">
                  <Icon className="w-6 h-6" aria-hidden="true" />
                </IconBox>
                <div className="space-y-2">
                  <h3 className="text-heading-h3 font-bold text-samne-white group-hover:text-samne-yellow transition-colors">
                    {pillar.title}
                  </h3>
                  <p className="text-body-sm text-samne-muted leading-relaxed">
                    {pillar.description}
                  </p>
                </div>
              </Card>
            );
          })}
        </div>
      </div>

      {/* Interior Cabin vs Exterior Auto Advertising Comparison */}
      <Card variant="dark" className="p-6 sm:p-8 lg:p-10 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-samne-border pb-6">
          <div className="space-y-1.5">
            <Badge variant="yellow" size="sm" dot>
              Format Distinction
            </Badge>
            <h3 className="text-heading-h2 font-bold text-samne-white pt-1">
              In-Cabin Illuminated Frame vs. Exterior Auto Wraps
            </h3>
          </div>
          <p className="text-base sm:text-lg font-semibold text-samne-offwhite max-w-md leading-relaxed">
            Samne does not sell exterior hood banners or rear stickers. We own the captive interior cabin experience.
          </p>
        </div>

        {/* Mobile Stacked Comparison Cards (below md) */}
        <div className="md:hidden space-y-4">
          {INTERIOR_VS_EXTERIOR.map((row) => (
            <div
              key={row.aspect}
              className="rounded-xl border border-samne-border bg-samne-bg/70 p-4 space-y-3"
            >
              <p className="text-body-xs font-bold uppercase tracking-wider text-samne-yellow">
                {row.aspect}
              </p>
              <div className="space-y-2 text-body-sm">
                <div className="flex items-start gap-2 text-samne-offwhite">
                  <Check className="w-4 h-4 text-samne-yellow shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <span className="block text-[11px] font-semibold uppercase tracking-wider text-samne-muted">
                      Samne In-Cabin Frame
                    </span>
                    <span>{row.samne}</span>
                  </div>
                </div>
                <div className="flex items-start gap-2 text-samne-muted pt-2 border-t border-samne-border/50">
                  <X className="w-4 h-4 text-samne-muted shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <span className="block text-[11px] font-semibold uppercase tracking-wider text-samne-muted/80">
                      Exterior Hood / Rear Sticker
                    </span>
                    <span>{row.exterior}</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Desktop Table (md and up) */}
        <div className="hidden md:block overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-samne-border text-body-xs uppercase tracking-wider text-samne-muted">
                <th className="py-3 pr-4 font-semibold">Dimension</th>
                <th className="py-3 px-4 font-bold text-samne-yellow">Samne In-Cabin Frame</th>
                <th className="py-3 pl-4 font-semibold">Exterior Hood / Rear Sticker</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-samne-border/60 text-body-sm">
              {INTERIOR_VS_EXTERIOR.map((row) => (
                <tr key={row.aspect} className="hover:bg-samne-card/40 transition-colors">
                  <td className="py-4 pr-4 font-semibold text-samne-white">{row.aspect}</td>
                  <td className="py-4 px-4 text-samne-offwhite">
                    <span className="inline-flex items-start gap-2">
                      <Check className="w-4 h-4 text-samne-yellow shrink-0 mt-0.5" aria-hidden="true" />
                      <span>{row.samne}</span>
                    </span>
                  </td>
                  <td className="py-4 pl-4 text-samne-muted">
                    <span className="inline-flex items-start gap-2">
                      <X className="w-4 h-4 text-samne-muted shrink-0 mt-0.5" aria-hidden="true" />
                      <span>{row.exterior}</span>
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </section>
  );
}
