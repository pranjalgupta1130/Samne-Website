import React from 'react';
import { Check, Minus } from 'lucide-react';
import { Badge, Card, SectionHeading } from '@/components/ui';

interface ComparisonRow {
  dimension: string;
  samne: string;
  billboards: string;
  metro: string;
  digital: string;
}

const COMPARISON_ROWS: ComparisonRow[] = [
  {
    dimension: 'Captive Dwell Time',
    samne: '18–24 minutes per passenger ride',
    billboards: '2–3 seconds at moving traffic speed',
    metro: '15–45 seconds walking past panels',
    digital: '< 1.5 seconds before scroll or skip',
  },
  {
    dimension: 'Attention Environment',
    samne: 'Sole ad inside cabin at ~0.5m sightline',
    billboards: 'Competes with skyline, signage, and traffic',
    metro: 'Shared concourse walls with crowd distractions',
    digital: 'Extreme feed clutter and ad fatigue',
  },
  {
    dimension: 'Hyperlocal Targeting',
    samne: 'Mumbai Western Suburbs & onward commuter routes',
    billboards: 'Fixed single intersection; high citywide waste',
    metro: 'Locked to fixed station entrances/platforms',
    digital: 'Broad geo-radius with rising acquisition costs',
  },
  {
    dimension: 'Attribution & Proof',
    samne: 'Geotagged photo audits + direct UTM QR scan telemetry',
    billboards: 'Estimated vehicular traffic counts only',
    metro: 'Estimated station footfall figures',
    digital: 'Digital clicks & impressions (susceptible to bots)',
  },
  {
    dimension: 'Day & Night Clarity',
    samne: '24/7 edge-lit cabin illumination',
    billboards: 'Dependent on external floodlights after dusk',
    metro: 'Lit inside stations; varied street visibility',
    digital: 'Small mobile screen in bright sunlight',
  },
  {
    dimension: 'Entry Cost & Commitment',
    samne: 'Focused 50-auto & 100-auto pilot tiers',
    billboards: 'High monthly lock-ins + large production spend',
    metro: 'High multi-station bundle minimums',
    digital: 'Continuous auction spend with zero physical recall',
  },
];

export function MediaComparisonMatrix() {
  return (
    <section className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-10">
      <SectionHeading
        eyebrow="Media Buyer Comparison"
        title="How Samne stacks up against traditional OOH & digital"
        highlightedText="traditional OOH & digital"
        description="Evaluate in-cabin auto-rickshaw placements across the exact dimensions performance leads and brand teams care about."
      />

      {/* Desktop Matrix Table (lg and up) */}
      <Card variant="dark" className="hidden lg:block overflow-hidden border-samne-border">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-samne-border bg-samne-card/80 text-body-xs uppercase tracking-wider text-samne-muted">
                <th className="py-4 px-5 font-semibold w-[18%]">Buyer Dimension</th>
                <th className="py-4 px-5 font-extrabold text-samne-yellow bg-samne-yellowLight/60 border-x border-samne-yellow/30 w-[23%]">
                  <div className="flex items-center gap-2">
                    <span>Samne In-Auto Frames</span>
                  </div>
                </th>
                <th className="py-4 px-5 font-semibold w-[20%]">Roadside Hoardings</th>
                <th className="py-4 px-5 font-semibold w-[20%]">Metro / Station Media</th>
                <th className="py-4 px-5 font-semibold w-[19%]">Paid Digital / Social</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-samne-border/70 text-body-xs">
              {COMPARISON_ROWS.map((row) => (
                <tr key={row.dimension} className="hover:bg-samne-card/30 transition-colors">
                  <td className="py-4 px-5 font-bold text-samne-white text-body-sm">
                    {row.dimension}
                  </td>
                  <td className="py-4 px-5 bg-samne-yellowLight/30 border-x border-samne-yellow/20 text-samne-white font-semibold leading-relaxed">
                    <span className="inline-flex items-start gap-2">
                      <Check className="w-4 h-4 text-samne-yellow shrink-0 mt-0.5" aria-hidden="true" />
                      <span>{row.samne}</span>
                    </span>
                  </td>
                  <td className="py-4 px-5 text-samne-muted leading-relaxed">{row.billboards}</td>
                  <td className="py-4 px-5 text-samne-muted leading-relaxed">{row.metro}</td>
                  <td className="py-4 px-5 text-samne-muted leading-relaxed">{row.digital}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      {/* Mobile & Tablet Stacked Cards (below lg - zero horizontal overflow) */}
      <div className="lg:hidden space-y-4">
        {COMPARISON_ROWS.map((row) => (
          <Card key={row.dimension} variant="dark" className="p-5 space-y-4">
            <div className="flex items-center justify-between border-b border-samne-border/70 pb-3">
              <h3 className="text-heading-h4 font-bold text-samne-white">{row.dimension}</h3>
              <Badge variant="yellow" size="sm">
                Comparison
              </Badge>
            </div>

            <div className="rounded-lg bg-samne-yellowLight/40 border border-samne-yellow/40 p-3.5 space-y-1">
              <span className="block text-[11px] font-bold uppercase tracking-wider text-samne-yellow">
                Samne In-Auto Frames
              </span>
              <p className="text-body-sm font-semibold text-samne-white flex items-start gap-2">
                <Check className="w-4 h-4 text-samne-yellow shrink-0 mt-0.5" aria-hidden="true" />
                <span>{row.samne}</span>
              </p>
            </div>

            <dl className="space-y-2.5 text-body-xs">
              <div className="flex items-start gap-2">
                <Minus className="w-3.5 h-3.5 text-samne-muted shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <dt className="font-semibold text-samne-offwhite">Roadside Hoardings:</dt>
                  <dd className="text-samne-muted">{row.billboards}</dd>
                </div>
              </div>
              <div className="flex items-start gap-2">
                <Minus className="w-3.5 h-3.5 text-samne-muted shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <dt className="font-semibold text-samne-offwhite">Metro / Station Media:</dt>
                  <dd className="text-samne-muted">{row.metro}</dd>
                </div>
              </div>
              <div className="flex items-start gap-2">
                <Minus className="w-3.5 h-3.5 text-samne-muted shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <dt className="font-semibold text-samne-offwhite">Paid Digital / Social:</dt>
                  <dd className="text-samne-muted">{row.digital}</dd>
                </div>
              </div>
            </dl>
          </Card>
        ))}
      </div>
    </section>
  );
}
