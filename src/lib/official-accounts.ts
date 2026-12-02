import crypto from 'crypto';
import path from 'path';
import {
  getExpectedAdminPassword,
  getOfficialProfile,
  getOfficialSession,
  isSamneOfficialDomain,
  type OfficialSession,
} from './auth';
import { readJsonStore, writeJsonStore } from './storage';

const ACCOUNTS_REDIS_KEY = 'samne:official_accounts_v1';
const ACCOUNTS_PATH = path.join(process.cwd(), 'data', 'official-accounts.json');

const MAX_RECOVERY_ATTEMPTS = 5;
const RECOVERY_COOLDOWN_MS = 60 * 1000;
const RECOVERY_TTL_MS = 15 * 60 * 1000;

export interface OfficialAccountRecord {
  email: string;
  name: string;
  role: string;
  passwordHash: string;
  passwordUpdatedAt: string;
  resetCodeHash?: string;
  resetCodeExpiresAt?: number;
  resetCodeIssuedAt?: number;
  resetCodeAttempts?: number;
  updatedAt: string;
}

const DEFAULT_OFFICIAL_EMAILS = ['dillan@samne.in', 'pranjal@samne.in'] as const;

export function hashPassword(plain: string): string {
  const salt = crypto.randomBytes(16).toString('hex');
  const derived = crypto.scryptSync(plain, salt, 64).toString('hex');
  return `${salt}:${derived}`;
}

export function verifyPasswordHash(plain: string, stored: string): boolean {
  if (!plain || !plain.trim() || plain.length > 256 || !stored.includes(':')) {
    return false;
  }
  const [salt, expectedHex] = stored.split(':');
  if (!salt || !expectedHex) return false;
  const derived = crypto.scryptSync(plain, salt, 64);
  const expectedBuf = Buffer.from(expectedHex, 'hex');
  if (derived.length !== expectedBuf.length) return false;
  return crypto.timingSafeEqual(derived, expectedBuf);
}

function hashRecoveryCode(code: string): string {
  const salt = crypto.randomBytes(16).toString('hex');
  const digest = crypto.createHash('sha256').update(`${salt}:${code}`).digest('hex');
  return `${salt}:${digest}`;
}

function verifyRecoveryCodeHash(code: string, stored: string | undefined): boolean {
  if (!stored || !stored.includes(':') || !/^\d{6}$/.test(code)) return false;
  const [salt, expectedHex] = stored.split(':');
  if (!salt || !expectedHex) return false;
  const actualBuf = crypto.createHash('sha256').update(`${salt}:${code}`).digest();
  const expectedBuf = Buffer.from(expectedHex, 'hex');
  if (actualBuf.length !== expectedBuf.length) return false;
  return crypto.timingSafeEqual(actualBuf, expectedBuf);
}

async function readAccountsFile(): Promise<OfficialAccountRecord[]> {
  const parsed = await readJsonStore<unknown>(ACCOUNTS_REDIS_KEY, ACCOUNTS_PATH, []);
  return Array.isArray(parsed) ? (parsed as OfficialAccountRecord[]) : [];
}

async function writeAccountsFile(accounts: OfficialAccountRecord[]): Promise<void> {
  await writeJsonStore(ACCOUNTS_REDIS_KEY, ACCOUNTS_PATH, accounts);
}

export async function ensureOfficialAccounts(): Promise<OfficialAccountRecord[]> {
  const existing = await readAccountsFile();
  const existingMap = new Map(existing.map((a) => [a.email.toLowerCase(), a]));
  let changed = false;

  for (const email of DEFAULT_OFFICIAL_EMAILS) {
    const rec = existingMap.get(email);
    if (!rec) {
      const bootstrap = getExpectedAdminPassword();
      const profile = getOfficialProfile(email);
      if (bootstrap && profile) {
        const nowIso = new Date().toISOString();
        existingMap.set(email, {
          email,
          name: profile.name,
          role: profile.role,
          passwordHash: hashPassword(bootstrap),
          passwordUpdatedAt: nowIso,
          updatedAt: nowIso,
        });
        changed = true;
      }
    } else if (!rec.passwordUpdatedAt) {
      rec.passwordUpdatedAt = rec.updatedAt || new Date().toISOString();
      changed = true;
    }
  }

  const list = Array.from(existingMap.values());
  if (changed && list.length > 0) {
    await writeAccountsFile(list);
  }
  return list;
}

export async function getVerifiedOfficialSession(): Promise<OfficialSession | null> {
  const session = getOfficialSession();
  if (!session) return null;

  const accounts = await ensureOfficialAccounts();
  const account = accounts.find((a) => a.email.toLowerCase() === session.email.toLowerCase());
  if (!account) return null;

  // Invalidate any session issued before the account's latest password change/reset
  if (account.passwordUpdatedAt !== session.pwdAt) {
    return null;
  }
  return session;
}

export async function verifyOfficialLogin(
  email: string,
  password: string
): Promise<OfficialAccountRecord | null> {
  const normalized = email.trim().toLowerCase();
  if (!isSamneOfficialDomain(normalized)) return null;
  if (!password || !password.trim() || password.length > 256) return null;

  const accounts = await ensureOfficialAccounts();
  const account = accounts.find((a) => a.email.toLowerCase() === normalized);
  if (!account) return null;

  return verifyPasswordHash(password, account.passwordHash) ? account : null;
}

export async function updateOfficialPassword(
  email: string,
  newPassword: string
): Promise<OfficialAccountRecord | null> {
  const normalized = email.trim().toLowerCase();
  const accounts = await ensureOfficialAccounts();
  const idx = accounts.findIndex((a) => a.email.toLowerCase() === normalized);
  if (idx === -1) return null;

  const nowIso = new Date().toISOString();
  accounts[idx] = {
    ...accounts[idx],
    passwordHash: hashPassword(newPassword),
    passwordUpdatedAt: nowIso,
    resetCodeHash: undefined,
    resetCodeExpiresAt: undefined,
    resetCodeIssuedAt: undefined,
    resetCodeAttempts: undefined,
    updatedAt: nowIso,
  };
  await writeAccountsFile(accounts);
  return accounts[idx];
}

export async function issueRecoveryCode(
  email: string
): Promise<{ issued: boolean; code?: string; cooldownSeconds?: number }> {
  const normalized = email.trim().toLowerCase();
  const accounts = await ensureOfficialAccounts();
  const idx = accounts.findIndex((a) => a.email.toLowerCase() === normalized);
  if (idx === -1) {
    return { issued: false };
  }

  const existing = accounts[idx];
  if (existing.resetCodeIssuedAt && Date.now() - existing.resetCodeIssuedAt < RECOVERY_COOLDOWN_MS) {
    const cooldownSeconds = Math.max(
      1,
      Math.ceil((existing.resetCodeIssuedAt + RECOVERY_COOLDOWN_MS - Date.now()) / 1000)
    );
    return { issued: false, cooldownSeconds };
  }

  const code = crypto.randomInt(100000, 1000000).toString();
  const now = Date.now();
  accounts[idx] = {
    ...existing,
    resetCodeHash: hashRecoveryCode(code),
    resetCodeExpiresAt: now + RECOVERY_TTL_MS,
    resetCodeIssuedAt: now,
    resetCodeAttempts: 0,
    updatedAt: new Date().toISOString(),
  };
  await writeAccountsFile(accounts);
  return { issued: true, code };
}

export async function resetPasswordWithRecoveryCode(
  email: string,
  code: string,
  newPassword: string
): Promise<{ ok: boolean; reason?: 'INVALID_OR_EXPIRED' | 'MAX_ATTEMPTS' }> {
  const normalized = email.trim().toLowerCase();
  const accounts = await ensureOfficialAccounts();
  const idx = accounts.findIndex((a) => a.email.toLowerCase() === normalized);
  if (idx === -1) {
    return { ok: false, reason: 'INVALID_OR_EXPIRED' };
  }

  const account = accounts[idx];
  if (!account.resetCodeHash || !account.resetCodeExpiresAt || Date.now() > account.resetCodeExpiresAt) {
    return { ok: false, reason: 'INVALID_OR_EXPIRED' };
  }

  const attempts = account.resetCodeAttempts ?? 0;
  if (attempts >= MAX_RECOVERY_ATTEMPTS) {
    return { ok: false, reason: 'MAX_ATTEMPTS' };
  }

  if (!verifyRecoveryCodeHash(code.trim(), account.resetCodeHash)) {
    const nextAttempts = attempts + 1;
    if (nextAttempts >= MAX_RECOVERY_ATTEMPTS) {
      accounts[idx] = {
        ...account,
        resetCodeHash: undefined,
        resetCodeExpiresAt: undefined,
        resetCodeAttempts: 0,
        updatedAt: new Date().toISOString(),
      };
      await writeAccountsFile(accounts);
      return { ok: false, reason: 'MAX_ATTEMPTS' };
    }

    accounts[idx] = {
      ...account,
      resetCodeAttempts: nextAttempts,
      updatedAt: new Date().toISOString(),
    };
    await writeAccountsFile(accounts);
    return { ok: false, reason: 'INVALID_OR_EXPIRED' };
  }

  const nowIso = new Date().toISOString();
  accounts[idx] = {
    ...account,
    passwordHash: hashPassword(newPassword),
    passwordUpdatedAt: nowIso,
    resetCodeHash: undefined,
    resetCodeExpiresAt: undefined,
    resetCodeIssuedAt: undefined,
    resetCodeAttempts: undefined,
    updatedAt: nowIso,
  };
  await writeAccountsFile(accounts);
  return { ok: true };
}
