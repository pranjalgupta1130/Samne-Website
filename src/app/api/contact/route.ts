import { NextRequest, NextResponse } from 'next/server';
import { sendContactEnquiryEmail } from '@/lib/mailer';
import { checkRateLimit, getClientIp } from '@/lib/rate-limit';

interface ContactPayload {
  name?: unknown;
  brand?: unknown;
  email?: unknown;
  phone?: unknown;
  corridors?: unknown;
  fleetTier?: unknown;
  duration?: unknown;
  notes?: unknown;
  contextTag?: unknown;
  website?: unknown;
}

function sanitizeString(value: unknown, maxLength = 500): string {
  if (typeof value !== 'string') return '';
  // Strip control characters and trim
  return value.replace(/[\x00-\x1F\x7F]/g, ' ').trim().slice(0, maxLength);
}

export async function POST(request: NextRequest) {
  const ip = getClientIp(request);
  const ipLimit = checkRateLimit({
    key: `contact:${ip}`,
    limit: 8,
    windowMs: 15 * 60 * 1000,
  });
  if (!ipLimit.allowed) {
    return NextResponse.json(
      { ok: false, message: 'Too many inquiries submitted. Please try again shortly.' },
      { status: 429, headers: { 'Retry-After': String(ipLimit.retryAfterSeconds) } }
    );
  }

  try {
    const body = (await request.json()) as ContactPayload;

    // Silent honeypot check for automated bot submissions
    const honeypot = sanitizeString(body.website, 200);
    if (honeypot.length > 0) {
      return NextResponse.json({
        ok: true,
        mode: 'filtered',
        referenceId: 'SMN-OK',
        message: 'Thank you. Your inquiry has been received.',
      });
    }

    const name = sanitizeString(body.name, 120);
    const brand = sanitizeString(body.brand, 140);
    const email = sanitizeString(body.email, 160);
    const phone = sanitizeString(body.phone, 40);
    const fleetTier = sanitizeString(body.fleetTier, 100);
    const duration = sanitizeString(body.duration, 60);
    const notes = sanitizeString(body.notes, 1500);
    const contextTag = sanitizeString(body.contextTag, 160);

    const corridors = Array.isArray(body.corridors)
      ? body.corridors
          .map((item) => sanitizeString(item, 60))
          .filter(Boolean)
          .slice(0, 12)
      : [];

    const errors: Record<string, string> = {};
    if (!name) errors.name = 'Please enter your name.';
    if (!brand) errors.brand = 'Please enter your brand or agency name.';
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      errors.email = 'Please enter a valid work email address.';
    }
    const digitsOnly = phone.replace(/\D/g, '');
    if (!phone || digitsOnly.length < 8) {
      errors.phone = 'Please enter a valid phone or WhatsApp number.';
    }

    if (Object.keys(errors).length > 0) {
      return NextResponse.json(
        { ok: false, message: 'Please check the highlighted fields.', errors },
        { status: 400 }
      );
    }

    const referenceId = `SMN-${Date.now().toString(36).toUpperCase()}`;

    const mailResult = await sendContactEnquiryEmail({
      referenceId,
      name,
      brand,
      email,
      phone,
      corridors,
      fleetTier,
      duration,
      contextTag,
      notes,
    });

    if (!mailResult.ok) {
      return NextResponse.json(
        {
          ok: false,
          message:
            'We could not deliver your email inquiry right now. Please try again or reach us directly on WhatsApp or phone.',
        },
        { status: mailResult.status || 502 }
      );
    }

    if (mailResult.mode === 'resend') {
      return NextResponse.json(
        {
          ok: true,
          mode: 'delivered',
          referenceId,
          message: 'Your campaign brief has been sent directly to the Samne team.',
        },
        { status: 200 }
      );
    }

    // Local non-Vercel development fallback when email provider is not configured
    return NextResponse.json(
      {
        ok: true,
        mode: 'brief-prepared',
        referenceId,
        message:
          'Your campaign brief is validated and ready. Use the WhatsApp or direct email handoff below to share it immediately with our Mumbai team.',
      },
      { status: 200 }
    );
  } catch {
    return NextResponse.json(
      { ok: false, message: 'Unable to process inquiry payload. Please verify your inputs.' },
      { status: 400 }
    );
  }
}
