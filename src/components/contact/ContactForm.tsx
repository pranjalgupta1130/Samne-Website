'use client';

import React, { useState, useEffect } from 'react';
import { ArrowRight, CheckCircle2, Mail, MessageCircle, RotateCcw } from 'lucide-react';
import { Badge, Button, Card, Input, Textarea } from '@/components/ui';
import { SITE_CONFIG } from '@/lib/constants';

export interface ContactFormProps {
  selectedCorridors: string[];
  fleetTierLabel: string;
  durationLabel: string;
  contextTag?: string;
  initialBrand?: string;
  initialEmail?: string;
  initialNotes?: string;
}

interface FormErrors {
  name?: string;
  brand?: string;
  email?: string;
  phone?: string;
}

export function ContactForm({
  selectedCorridors,
  fleetTierLabel,
  durationLabel,
  contextTag,
  initialBrand = '',
  initialEmail = '',
  initialNotes = '',
}: ContactFormProps) {
  const [name, setName] = useState('');
  const [brand, setBrand] = useState(initialBrand);
  const [email, setEmail] = useState(initialEmail);
  const [phone, setPhone] = useState('');
  const [notes, setNotes] = useState(initialNotes);
  const [website, setWebsite] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});
  const [serverError, setServerError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitResult, setSubmitResult] = useState<{
    mode: string;
    referenceId: string;
    message: string;
  } | null>(null);

  useEffect(() => {
    if (initialBrand && !brand) setBrand(initialBrand);
    if (initialEmail && !email) setEmail(initialEmail);
    if (initialNotes && !notes) setNotes(initialNotes);
  }, [initialBrand, initialEmail, initialNotes, brand, email, notes]);

  const validateClient = (): boolean => {
    const nextErrors: FormErrors = {};
    if (!name.trim()) nextErrors.name = 'Please enter your name.';
    if (!brand.trim()) nextErrors.brand = 'Please enter your brand or agency name.';
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      nextErrors.email = 'Please enter a valid work email address.';
    }
    const digits = phone.replace(/\D/g, '');
    if (!phone.trim() || digits.length < 8) {
      nextErrors.phone = 'Please enter a valid phone or WhatsApp number.';
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setServerError('');
    if (!validateClient()) return;

    setIsSubmitting(true);
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: name.trim(),
          brand: brand.trim(),
          email: email.trim(),
          phone: phone.trim(),
          corridors: selectedCorridors,
          fleetTier: fleetTierLabel,
          duration: durationLabel,
          notes: notes.trim(),
          contextTag: contextTag || '',
          website,
        }),
      });

      const data = await res.json();
      if (!res.ok || !data.ok) {
        if (data.errors) setErrors(data.errors);
        setServerError(data.message || 'Please check your form details and try again.');
      } else {
        setSubmitResult({
          mode: data.mode,
          referenceId: data.referenceId,
          message: data.message,
        });
      }
    } catch {
      setServerError('Network issue while submitting. You can also send your brief directly via WhatsApp or email.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const corridorsSummary = selectedCorridors.join(', ') || 'Mumbai Citywide';
  const handoffBody = [
    submitResult ? `Reference: ${submitResult.referenceId}` : '',
    `Name: ${name}`,
    `Brand / Agency: ${brand}`,
    `Work Email: ${email}`,
    `Phone / WhatsApp: ${phone}`,
    `Corridors: ${corridorsSummary}`,
    `Fleet Tier: ${fleetTierLabel}`,
    `Duration: ${durationLabel}`,
    contextTag ? `Context: ${contextTag}` : '',
    notes ? `Notes: ${notes}` : '',
  ]
    .filter(Boolean)
    .join('\n');

  const whatsappHandoffUrl = `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encodeURIComponent(
    `Hi Samne team, here is my Mumbai campaign brief:\n\n${handoffBody}`
  )}`;

  const mailtoHandoffUrl = `mailto:${SITE_CONFIG.contactEmail}?subject=${encodeURIComponent(
    `Samne Pilot Inquiry: ${brand || 'Brand Campaign'}`
  )}&body=${encodeURIComponent(handoffBody)}`;

  if (submitResult) {
    return (
      <Card variant="dark" glowing className="p-6 sm:p-8 space-y-6">
        <div className="flex items-start gap-3.5">
          <CheckCircle2 className="w-6 h-6 text-samne-yellow shrink-0 mt-1" aria-hidden="true" />
          <div className="space-y-1.5">
            <Badge variant="yellow" size="sm" dot>
              Ref: {submitResult.referenceId}
            </Badge>
            <h2 className="text-heading-h2 font-bold text-samne-white pt-1">
              Pilot Brief Ready for {brand}
            </h2>
            <p className="text-body-sm text-samne-muted leading-relaxed">
              {submitResult.message}
            </p>
          </div>
        </div>

        <div className="rounded-xl bg-samne-card border border-samne-border p-4 space-y-2 text-body-xs text-samne-offwhite">
          <p>
            <span className="text-samne-muted">Corridors:</span>{' '}
            <span className="font-semibold">{corridorsSummary}</span>
          </p>
          <p>
            <span className="text-samne-muted">Fleet & Duration:</span>{' '}
            <span className="font-semibold text-samne-yellow">
              {fleetTierLabel} • {durationLabel}
            </span>
          </p>
          <p>
            <span className="text-samne-muted">Reply Contact:</span>{' '}
            <span className="font-semibold">{email}</span>
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-3">
          <Button
            href={whatsappHandoffUrl}
            external
            variant="primary"
            size="lg"
            className="flex-1"
            iconLeft={<MessageCircle className="w-4 h-4" />}
          >
            Send Brief on WhatsApp
          </Button>
          <Button
            href={mailtoHandoffUrl}
            external
            variant="outline"
            size="lg"
            className="flex-1"
            iconLeft={<Mail className="w-4 h-4 text-samne-yellow" />}
          >
            Open in Email Client
          </Button>
        </div>

        <button
          type="button"
          onClick={() => setSubmitResult(null)}
          className="min-h-[44px] inline-flex items-center gap-2 text-body-xs font-semibold text-samne-muted hover:text-samne-yellow transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-samne-yellow rounded px-2"
        >
          <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
          <span>Edit or Submit Another Inquiry</span>
        </button>
      </Card>
    );
  }

  return (
    <Card variant="default" className="p-6 sm:p-8 space-y-6">
      <div className="space-y-1.5 border-b border-samne-border/70 pb-4">
        <span className="text-body-xs font-semibold uppercase tracking-wider text-samne-yellow">
          Step 2 • Brand & Contact Details
        </span>
        <h2 className="text-heading-h2 font-bold text-samne-white">
          Send your campaign inquiry
        </h2>
        <p className="text-body-xs text-samne-muted">
          Your selected corridors ({corridorsSummary}) and fleet tier ({fleetTierLabel}) are automatically attached.
        </p>
      </div>

      {serverError && (
        <div
          role="alert"
          className="rounded-lg border border-samne-yellow bg-samne-yellowLight/40 px-4 py-3 text-body-xs font-semibold text-samne-yellow"
        >
          {serverError}
        </div>
      )}

      <form onSubmit={handleSubmit} noValidate className="space-y-5">
        <input
          type="text"
          name="companyWebsite"
          value={website}
          onChange={(e) => setWebsite(e.target.value)}
          tabIndex={-1}
          autoComplete="off"
          aria-hidden="true"
          className="hidden"
        />
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Input
            label="Your Name"
            placeholder="e.g. Rahul Sharma"
            value={name}
            onChange={(e) => {
              setName(e.target.value);
              if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
            }}
            error={errors.name}
            required
          />
          <Input
            label="Brand / Agency Name"
            placeholder="e.g. Nykaa, Swiggy, Madison"
            value={brand}
            onChange={(e) => {
              setBrand(e.target.value);
              if (errors.brand) setErrors((prev) => ({ ...prev, brand: undefined }));
            }}
            error={errors.brand}
            required
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Input
            label="Work Email"
            type="email"
            placeholder="name@company.com"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
            }}
            error={errors.email}
            required
          />
          <Input
            label="Phone / WhatsApp"
            type="tel"
            placeholder="+91 75066 98348"
            value={phone}
            onChange={(e) => {
              setPhone(e.target.value);
              if (errors.phone) setErrors((prev) => ({ ...prev, phone: undefined }));
            }}
            error={errors.phone}
            required
          />
        </div>

        <Textarea
          label="Campaign Objectives & Creative Notes"
          placeholder="Tell us about your launch timeline, offer/QR landing page goal, or specific Mumbai pockets..."
          rows={4}
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
        />

        <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <Button
            type="submit"
            variant="primary"
            size="lg"
            className="w-full sm:w-auto"
            isLoading={isSubmitting}
            iconRight={<ArrowRight className="w-4 h-4" />}
          >
            Submit Pilot Brief
          </Button>
          <span className="text-body-xs text-samne-muted">
            No automated card checkout • Direct B2B scoping
          </span>
        </div>
      </form>
    </Card>
  );
}
