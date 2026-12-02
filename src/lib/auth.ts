import crypto from 'crypto';
import { cookies } from 'next/headers';

export const SESSION_COOKIE_NAME = 'samne_official_session';

/** Strict single-@ direct @samne.in official email format. */
export const SAMNE_OFFICIAL_EMAIL_RE = /^[a-z0-9._%+-]+@samne\.in$/;

export interface OfficialSession {
  email: string;
  name: string;
  role: string;
  pwdAt: string;
  exp: number;
}

const OFFICIAL_PROFILES: Record<string, { name: string; role: string }> = {
  'dillan@samne.in': {
    name: 'Dillan Kacheria',
    role: 'Founder, Samne',
  },
  'pranjal@samne.in': {
    name: 'Pranjal',
    role: 'Operations & Growth, Samne',
  },
};

export function isSamneOfficialDomain(normalizedEmail: string): boolean {
  if (!normalizedEmail || normalizedEmail.length > 160) return false;
  return SAMNE_OFFICIAL_EMAIL_RE.test(normalizedEmail);
}

export function getAuthSecret(): string | null {
  const configured = process.env.SAMNE_AUTH_SECRET;
  if (process.env.VERCEL === '1') {
    if (!configured || configured.length < 32) {
      return null;
    }
    return configured;
  }
  if (configured && configured.length >= 32) {
    return configured;
  }
  return process.env.SAMNE_ADMIN_PASSWORD || 'samne-local-dev-auth-secret-2026-min32';
}

export function getExpectedAdminPassword(): string | null {
  if (process.env.SAMNE_ADMIN_PASSWORD) {
    return process.env.SAMNE_ADMIN_PASSWORD;
  }
  // Fail closed in hosted Vercel production if SAMNE_ADMIN_PASSWORD is not configured
  if (process.env.VERCEL === '1') {
    return null;
  }
  return 'samne-official-2026';
}

export function getOfficialProfile(email: string): { name: string; role: string } | null {
  const normalized = email.trim().toLowerCase();
  return OFFICIAL_PROFILES[normalized] || null;
}

function signPayload(encodedPayload: string): string | null {
  const secret = getAuthSecret();
  if (!secret) return null;
  return crypto.createHmac('sha256', secret).update(encodedPayload).digest('base64url');
}

export function createSessionToken(email: string, passwordUpdatedAt: string): string | null {
  const normalized = email.trim().toLowerCase();
  const profile = getOfficialProfile(normalized);
  if (!profile) {
    return null;
  }
  const payload: OfficialSession = {
    email: normalized,
    name: profile.name,
    role: profile.role,
    pwdAt: passwordUpdatedAt,
    exp: Date.now() + 7 * 24 * 60 * 60 * 1000,
  };
  const encoded = Buffer.from(JSON.stringify(payload), 'utf8').toString('base64url');
  const sig = signPayload(encoded);
  if (!sig) return null;
  return `${encoded}.${sig}`;
}

export function verifySessionToken(token: string | undefined | null): OfficialSession | null {
  if (!token || !token.includes('.')) return null;
  const [encoded, sig] = token.split('.');
  if (!encoded || !sig) return null;

  const expectedSig = signPayload(encoded);
  if (!expectedSig) return null;

  const sigBuf = Buffer.from(sig, 'utf8');
  const expectedBuf = Buffer.from(expectedSig, 'utf8');
  if (sigBuf.length !== expectedBuf.length || !crypto.timingSafeEqual(sigBuf, expectedBuf)) {
    return null;
  }

  try {
    const parsed = JSON.parse(Buffer.from(encoded, 'base64url').toString('utf8')) as OfficialSession;
    if (!parsed.email || !parsed.exp || !parsed.pwdAt || Date.now() > parsed.exp) return null;
    if (!isSamneOfficialDomain(parsed.email) || !getOfficialProfile(parsed.email)) return null;
    return parsed;
  } catch {
    return null;
  }
}

export function getOfficialSession(): OfficialSession | null {
  const cookieStore = cookies();
  const token = cookieStore.get(SESSION_COOKIE_NAME)?.value;
  return verifySessionToken(token);
}
