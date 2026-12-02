import { NextRequest, NextResponse } from 'next/server';
import { isSamneOfficialDomain } from '@/lib/auth';
import { resetPasswordWithRecoveryCode } from '@/lib/official-accounts';
import { checkRateLimit, getClientIp } from '@/lib/rate-limit';

export async function POST(request: NextRequest) {
  const ip = getClientIp(request);
  const ipLimit = checkRateLimit({
    key: `auth:reset:${ip}`,
    limit: 12,
    windowMs: 15 * 60 * 1000,
  });
  if (!ipLimit.allowed) {
    return NextResponse.json(
      { ok: false, message: 'Too many reset attempts. Please try again later.' },
      { status: 429, headers: { 'Retry-After': String(ipLimit.retryAfterSeconds) } }
    );
  }

  try {
    const body = (await request.json()) as {
      email?: unknown;
      code?: unknown;
      newPassword?: unknown;
      confirmPassword?: unknown;
    };

    const email = typeof body.email === 'string' ? body.email.trim().toLowerCase() : '';
    const code = typeof body.code === 'string' ? body.code.trim() : '';
    const newPassword = typeof body.newPassword === 'string' ? body.newPassword : '';
    const confirmPassword = typeof body.confirmPassword === 'string' ? body.confirmPassword : '';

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

    if (!/^\d{6}$/.test(code)) {
      return NextResponse.json(
        { ok: false, message: 'Please enter the 6-digit recovery code.' },
        { status: 400 }
      );
    }

    if (newPassword.trim().length < 8 || newPassword.length > 256) {
      return NextResponse.json(
        { ok: false, message: 'New passcode must be at least 8 characters long.' },
        { status: 400 }
      );
    }

    if (newPassword !== confirmPassword) {
      return NextResponse.json(
        { ok: false, message: 'New passcode and confirmation do not match.' },
        { status: 400 }
      );
    }

    const result = await resetPasswordWithRecoveryCode(email, code, newPassword);
    if (!result.ok) {
      if (result.reason === 'MAX_ATTEMPTS') {
        return NextResponse.json(
          {
            ok: false,
            code: 'MAX_ATTEMPTS',
            message: 'Too many failed recovery attempts. Please request a new 6-digit code.',
          },
          { status: 429 }
        );
      }
      return NextResponse.json(
        { ok: false, message: 'Invalid or expired recovery code.' },
        { status: 400 }
      );
    }

    return NextResponse.json({
      ok: true,
      message: 'Passcode reset successfully. You can now sign in with your new passcode.',
    });
  } catch {
    return NextResponse.json(
      { ok: false, message: 'Unable to reset passcode.' },
      { status: 400 }
    );
  }
}
