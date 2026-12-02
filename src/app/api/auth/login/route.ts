import { NextRequest, NextResponse } from 'next/server';
import {
  SESSION_COOKIE_NAME,
  createSessionToken,
  isSamneOfficialDomain,
} from '@/lib/auth';
import { verifyOfficialLogin } from '@/lib/official-accounts';
import { checkRateLimit, getClientIp } from '@/lib/rate-limit';

export async function POST(request: NextRequest) {
  const ip = getClientIp(request);
  const ipLimit = checkRateLimit({
    key: `auth:login:${ip}`,
    limit: 10,
    windowMs: 15 * 60 * 1000,
  });
  if (!ipLimit.allowed) {
    return NextResponse.json(
      { ok: false, message: 'Too many sign-in attempts. Please try again later.' },
      { status: 429, headers: { 'Retry-After': String(ipLimit.retryAfterSeconds) } }
    );
  }

  try {
    const body = (await request.json()) as { email?: unknown; password?: unknown };
    const email = typeof body.email === 'string' ? body.email.trim().toLowerCase() : '';
    const password = typeof body.password === 'string' ? body.password : '';

    // 1. Strict @samne.in domain & single-@ email check FIRST (before any account/password lookup)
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

    if (password.length > 256) {
      return NextResponse.json(
        {
          ok: false,
          code: 'INVALID_CREDENTIALS',
          message: 'Invalid @samne.in email or portal passcode.',
        },
        { status: 400 }
      );
    }

    // 2. Verify per-account salted scrypt hash
    const account = await verifyOfficialLogin(email, password);
    if (!account) {
      return NextResponse.json(
        {
          ok: false,
          code: 'INVALID_CREDENTIALS',
          message: 'Invalid @samne.in email or portal passcode.',
        },
        { status: 401 }
      );
    }

    const token = createSessionToken(account.email, account.passwordUpdatedAt);
    if (!token) {
      return NextResponse.json(
        { ok: false, message: 'Authentication service is not configured.' },
        { status: 500 }
      );
    }

    const response = NextResponse.json({
      ok: true,
      user: {
        email: account.email,
        name: account.name,
        role: account.role,
      },
    });

    const isHttps =
      request.headers.get('x-forwarded-proto') === 'https' ||
      request.nextUrl.protocol === 'https:';

    response.cookies.set(SESSION_COOKIE_NAME, token, {
      httpOnly: true,
      sameSite: 'lax',
      secure: isHttps,
      path: '/',
      maxAge: 60 * 60 * 24 * 7,
    });

    return response;
  } catch {
    return NextResponse.json(
      { ok: false, message: 'Unable to process login request.' },
      { status: 400 }
    );
  }
}
