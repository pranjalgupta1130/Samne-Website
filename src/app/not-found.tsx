import React from 'react';
import { ArrowLeft, Compass, Layers, MapPin, MessageCircle } from 'lucide-react';
import { Badge, Button, Card } from '@/components/ui';

export default function NotFound() {
  return (
    <div className="bg-samne-bg text-samne-offwhite py-16 sm:py-24 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto">
      <Card variant="dark" glowing className="p-8 sm:p-12 text-center space-y-6">
        <div className="flex justify-center">
          <Badge variant="yellow" size="md" dot>
            404 • Route Not Found
          </Badge>
        </div>

        <div className="space-y-3">
          <h1 className="text-display-xl font-extrabold tracking-tight text-samne-white">
            Wrong turn. This route isn&apos;t on our{' '}
            <span className="text-samne-yellow">Mumbai map.</span>
          </h1>
          <p className="text-body-md text-samne-muted max-w-xl mx-auto leading-relaxed">
            The page you requested may have moved or does not exist. Jump back to Samne&apos;s main corridors below to explore our in-auto format, verified pilots, or campaign planner.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center justify-center gap-3 pt-2">
          <Button
            href="/"
            variant="primary"
            size="md"
            iconLeft={<ArrowLeft className="w-4 h-4" />}
          >
            Back to Homepage
          </Button>
          <Button
            href="/format"
            variant="outline"
            size="md"
            iconLeft={<Layers className="w-4 h-4 text-samne-yellow" />}
          >
            Explore the Format
          </Button>
          <Button
            href="/campaigns"
            variant="outline"
            size="md"
            iconLeft={<Compass className="w-4 h-4 text-samne-yellow" />}
          >
            View Case Studies
          </Button>
          <Button
            href="/contact"
            variant="secondary"
            size="md"
            iconLeft={<MessageCircle className="w-4 h-4 text-samne-yellow" />}
          >
            Plan a Pilot
          </Button>
        </div>

        <div className="pt-4 border-t border-samne-border/60 flex items-center justify-center gap-2 text-body-xs text-samne-muted">
          <MapPin className="w-3.5 h-3.5 text-samne-yellow shrink-0" aria-hidden="true" />
          <span>Samne In-Auto Transit Network • samne.in</span>
        </div>
      </Card>
    </div>
  );
}
