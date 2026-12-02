import { NextRequest, NextResponse } from 'next/server';
import { SESSION_COOKIE_NAME, createSessionToken } from '@/lib/auth';
import {
  getVerifiedOfficialSession,
  updateOfficialPassword,
  verifyOfficialLogin,
} from '@/lib/official-accounts';

export async function POST(request: NextRequest) {
  const session = await getVerifiedOfficialSession();
  if (!session) {
    return NextResponse.json(
      { ok: false, message: 'Authentication required. Please sign in first.' },
      { status: 401 }
    );
  }

  try {
    const body = (await request.json()) as {
      currentPassword?: unknown;
      newPassword?: unknown;
      confirmPassword?: unknown;
    };

    const currentPassword = typeof body.currentPassword === 'string' ? body.currentPassword : '';
    const newPassword = typeof body.newPassword === 'string' ? body.newPassword : '';
    const confirmPassword = typeof body.confirmPassword === 'string' ? body.confirmPassword : '';

    if (!currentPassword.trim()) {
      return NextResponse.json(
        { ok: false, message: 'Please enter your current passcode.' },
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

    const verified = await verifyOfficialLogin(session.email, currentPassword);
    if (!verified) {
      return NextResponse.json(
        { ok: false, message: 'Current passcode is incorrect.' },
        { status: 401 }
      );
    }

    const updated = await updateOfficialPassword(session.email, newPassword);
    if (!updated) {
      return NextResponse.json(
        { ok: false, message: 'Unable to update passcode for this account.' },
        { status: 500 }
      );
    }

    const refreshedToken = createSessionToken(updated.email, updated.passwordUpdatedAt);
    if (!refreshedToken) {
      return NextResponse.json(
        { ok: false, message: 'Authentication service is not configured.' },
        { status: 500 }
      );
    }

    const isHttps =
      request.headers.get('x-forwarded-proto') === 'https' ||
      request.nextUrl.protocol === 'https:';

    const response = NextResponse.json({
      ok: true,
      message: 'Passcode updated successfully.',
    });
    response.cookies.set(SESSION_COOKIE_NAME, refreshedToken, {
      httpOnly: true,
      sameSite: 'lax',
      secure: isHttps,
      path: '/',
      maxAge: 60 * 60 * 24 * 7,
    });
    return response;
  } catch {
    return NextResponse.json(
      { ok: false, message: 'Unable to process change-password request.' },
      { status: 400 }
    );
  }
}
