import { NextRequest, NextResponse } from 'next/server';
import { isSamneOfficialDomain } from '@/lib/auth';
import { sendRecoveryCodeEmail } from '@/lib/mailer';
import { issueRecoveryCode } from '@/lib/official-accounts';
import { checkRateLimit, getClientIp } from '@/lib/rate-limit';

export async function POST(request: NextRequest) {
  const ip = getClientIp(request);
  const ipLimit = checkRateLimit({
    key: `auth:forgot:${ip}`,
    limit: 5,
    windowMs: 15 * 60 * 1000,
  });
  if (!ipLimit.allowed) {
    return NextResponse.json(
      { ok: false, message: 'Too many recovery requests. Please try again later.' },
      { status: 429, headers: { 'Retry-After': String(ipLimit.retryAfterSeconds) } }
    );
  }

  try {
    const body = (await request.json()) as { email?: unknown };
    const email = typeof body.email === 'string' ? body.email.trim().toLowerCase() : '';

    // 1. Strict @samne.in domain check FIRST
    if (!isSamneOfficialDomain(email)) {
      return NextResponse.json(
        {
          ok: false,
          code: 'INVALID_DOMAIN',
          message: 'Access restricted: only @samne.in official email accounts are permitted.',
        },
        { status: 403 }
      );
    }

    const { issued, code, cooldownSeconds } = await issueRecoveryCode(email);
    if (cooldownSeconds) {
      return NextResponse.json(
        {
          ok: false,
          message: `Please wait ${cooldownSeconds} seconds before requesting another recovery code.`,
        },
        { status: 429, headers: { 'Retry-After': String(cooldownSeconds) } }
      );
    }

    const hasResendKey = Boolean(process.env.RESEND_API_KEY?.trim());
    if (!hasResendKey && process.env.VERCEL === '1') {
      return NextResponse.json(
        {
          ok: false,
          message: 'Email recovery service is currently unavailable. Please contact the Samne administrator.',
        },
        { status: 503 }
      );
    }

    if (issued && code) {
      const mailResult = await sendRecoveryCodeEmail({ to: email, code });
      if (!mailResult.ok) {
        return NextResponse.json(
          {
            ok: false,
            message: 'Unable to send recovery email right now. Please try again shortly.',
          },
          { status: mailResult.status || 502 }
        );
      }
    }

    const isLocalDev = !hasResendKey && process.env.VERCEL !== '1';
    return NextResponse.json({
      ok: true,
      delivery: hasResendKey ? 'email' : 'local-terminal',
      message: isLocalDev
        ? 'Email delivery is not configured in local dev. If this @samne.in official account is registered, check your local server terminal output for the 6-digit recovery code (valid 15 minutes).'
        : 'If this @samne.in official account is registered, a 6-digit recovery code has been sent to that @samne.in inbox (valid 15 minutes).',
    });
  } catch {
    return NextResponse.json(
      { ok: false, message: 'Unable to process recovery request.' },
      { status: 400 }
    );
  }
}
