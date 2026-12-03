'use client';

import React, { useId, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Eye,
  EyeOff,
  FilePlus2,
  KeyRound,
  Lock,
  LogOut,
  Plus,
  ShieldCheck,
  Trash2,
} from 'lucide-react';
import { Badge, Button, Card, Input, Textarea } from '@/components/ui';
import type { Campaign, CampaignCategory } from '@/data/campaigns';
import type { Insight, InsightCategory } from '@/data/insights';
import type { OfficialSession } from '@/lib/auth';
import { cn } from '@/lib/utils';

const CATEGORIES: InsightCategory[] = [
  'Pilot Playbooks',
  'Commuter Psychology',
  'Hyperlocal Corridors',
  'Proof & Attribution',
];

const CAMPAIGN_CATEGORIES: CampaignCategory[] = ['Format & QR Pilot', 'Luxury Retail'];
const CAMPAIGN_STATUSES: Campaign['status'][] = ['Verified Brand Campaign', 'Completed Pilot'];

const COVER_OPTIONS = [
  { label: 'In-Cabin Pilot (Stuck in Traffic)', value: '/images/stuck-in-traffic-cabin.jpg' },
  { label: 'Partition Mount (Your Ad Here)', value: '/images/your-ad-here-cabin.jpg' },
  { label: 'Day + Night Coverage Comparison', value: '/images/day-night-coverage.jpg' },
];

const SAMNE_EMAIL_RE = /^[a-z0-9._%+-]+@samne\.in$/;

interface DraftSection {
  id: string;
  heading: string;
  body: string;
}

interface OfficialPortalProps {
  initialSession: OfficialSession | null;
  initialPublished: Insight[];
  initialCampaigns?: Campaign[];
}

interface PasscodeFieldProps {
  label: string;
  value: string;
  onChange: (value: string) => void;
  placeholder: string;
  error?: string;
  helperText?: string;
  required?: boolean;
}

function PasscodeField({
  label,
  value,
  onChange,
  placeholder,
  error,
  helperText,
  required = true,
}: PasscodeFieldProps) {
  const fieldId = useId();
  const [visible, setVisible] = useState(false);

  return (
    <div className="w-full space-y-1.5 text-left">
      <label
        htmlFor={fieldId}
        className="block text-body-xs font-semibold uppercase tracking-wider text-samne-muted"
      >
        {label}
        {required && <span className="text-samne-yellow ml-1">*</span>}
      </label>
      <div className="relative">
        <input
          id={fieldId}
          type={visible ? 'text' : 'password'}
          placeholder={placeholder}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          aria-invalid={error ? 'true' : 'false'}
          aria-describedby={error ? `${fieldId}-error` : helperText ? `${fieldId}-helper` : undefined}
          required={required}
          className={cn(
            'w-full bg-samne-dark border text-samne-white text-body-sm rounded-md pl-4 pr-12 py-3 placeholder:text-samne-muted/70 transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-samne-yellow',
            error
              ? 'border-samne-yellow focus:border-samne-yellow shadow-glow-sm'
              : 'border-samne-border focus:border-samne-yellow'
          )}
        />
        <button
          type="button"
          onClick={() => setVisible((prev) => !prev)}
          aria-label={visible ? `Hide ${label.toLowerCase()}` : `Show ${label.toLowerCase()}`}
          aria-pressed={visible}
          className="absolute right-1.5 top-1/2 -translate-y-1/2 min-h-[44px] min-w-[44px] inline-flex items-center justify-center rounded-md text-samne-muted hover:text-samne-yellow transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-samne-yellow"
        >
          {visible ? (
            <EyeOff className="w-4 h-4" aria-hidden="true" />
          ) : (
            <Eye className="w-4 h-4" aria-hidden="true" />
          )}
        </button>
      </div>
      {error ? (
        <p
          id={`${fieldId}-error`}
          role="alert"
          className="text-body-xs text-samne-yellow font-medium flex items-center gap-1.5 mt-1"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-samne-yellow shrink-0" aria-hidden="true" />
          <span>{error}</span>
        </p>
      ) : helperText ? (
        <p id={`${fieldId}-helper`} className="text-body-xs text-samne-muted">
          {helperText}
        </p>
      ) : null}
    </div>
  );
}

export function OfficialPortal({
  initialSession,
  initialPublished,
  initialCampaigns = [],
}: OfficialPortalProps) {
  const router = useRouter();
  const categoryId = useId();
  const coverId = useId();
  const csCategoryId = useId();
  const csStatusId = useId();
  const csCoverId = useId();

  const [session, setSession] = useState<OfficialSession | null>(initialSession);
  const [publishedPosts, setPublishedPosts] = useState<Insight[]>(initialPublished);
  const [campaignsList, setCampaignsList] = useState<Campaign[]>(initialCampaigns);

  // Login & Forgot Password view state
  const [authView, setAuthView] = useState<'login' | 'forgot-request' | 'forgot-reset'>('login');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [emailError, setEmailError] = useState('');
  const [passwordError, setPasswordError] = useState('');
  const [loginError, setLoginError] = useState('');
  const [isLoggingIn, setIsLoggingIn] = useState(false);

  // Forgot Password state
  const [recoveryEmail, setRecoveryEmail] = useState('');
  const [recoveryCode, setRecoveryCode] = useState('');
  const [resetNewPassword, setResetNewPassword] = useState('');
  const [resetConfirmPassword, setResetConfirmPassword] = useState('');
  const [recoveryInfo, setRecoveryInfo] = useState('');
  const [recoveryError, setRecoveryError] = useState('');
  const [isRecovering, setIsRecovering] = useState(false);

  // Change Password state (authenticated)
  const [showChangePassword, setShowChangePassword] = useState(false);
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmNewPassword, setConfirmNewPassword] = useState('');
  const [changePwError, setChangePwError] = useState('');
  const [changePwSuccess, setChangePwSuccess] = useState('');
  const [isChangingPw, setIsChangingPw] = useState(false);

  // Composer state
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState<InsightCategory>('Pilot Playbooks');
  const [readTime, setReadTime] = useState('4 min read');
  const [coverImage, setCoverImage] = useState(COVER_OPTIONS[0].value);
  const [excerpt, setExcerpt] = useState('');
  const [takeawaysText, setTakeawaysText] = useState('');
  const [sections, setSections] = useState<DraftSection[]>([
    { id: 'sec-1', heading: '', body: '' },
  ]);
  const [showPreview, setShowPreview] = useState(false);
  const [publishError, setPublishError] = useState('');
  const [publishSuccess, setPublishSuccess] = useState<Insight | null>(null);
  const [isPublishing, setIsPublishing] = useState(false);

  // Two-step delete confirmation state
  const [confirmDeleteSlug, setConfirmDeleteSlug] = useState<string | null>(null);
  const [deletingSlug, setDeletingSlug] = useState<string | null>(null);
  const [deleteError, setDeleteError] = useState('');

  // Case Study composer & management state
  const [csTitle, setCsTitle] = useState('');
  const [csClient, setCsClient] = useState('');
  const [csCategory, setCsCategory] = useState<CampaignCategory>('Format & QR Pilot');
  const [csStatus, setCsStatus] = useState<Campaign['status']>('Verified Brand Campaign');
  const [csCoverImage, setCsCoverImage] = useState(COVER_OPTIONS[0].value);
  const [csLocation, setCsLocation] = useState('Mumbai Western Suburbs');
  const [csVehicleCount, setCsVehicleCount] = useState('50 Auto-Rickshaws');
  const [csDuration, setCsDuration] = useState('30 Days');
  const [csSummary, setCsSummary] = useState('');
  const [csLearningsText, setCsLearningsText] = useState('');
  const [csMetricLabel, setCsMetricLabel] = useState('');
  const [csMetricValue, setCsMetricValue] = useState('');
  const [csPublishError, setCsPublishError] = useState('');
  const [csPublishSuccess, setCsPublishSuccess] = useState<Campaign | null>(null);
  const [isCsPublishing, setIsCsPublishing] = useState(false);
  const [csConfirmDeleteSlug, setCsConfirmDeleteSlug] = useState<string | null>(null);
  const [csDeletingSlug, setCsDeletingSlug] = useState<string | null>(null);
  const [csDeleteError, setCsDeleteError] = useState('');

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError('');
    setEmailError('');
    setPasswordError('');

    const normalizedEmail = email.trim().toLowerCase();
    if (!SAMNE_EMAIL_RE.test(normalizedEmail)) {
      setEmailError('Access restricted: only @samne.in official email accounts are permitted.');
      return;
    }

    if (!password.trim()) {
      setPasswordError('Please enter your Samne portal passcode.');
      return;
    }

    setIsLoggingIn(true);
    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: normalizedEmail, password }),
      });
      const data = await res.json();
      if (!res.ok || !data.ok) {
        if (data.code === 'INVALID_DOMAIN') {
          setEmailError(data.message);
        } else {
          setPasswordError(data.message || 'Invalid @samne.in email or portal passcode.');
        }
      } else {
        setSession({
          email: data.user.email,
          name: data.user.name,
          role: data.user.role,
          pwdAt: data.user.pwdAt || '',
          exp: Date.now() + 7 * 24 * 60 * 60 * 1000,
        });
        setPassword('');
        fetch('/api/campaigns')
          .then((r) => (r.ok ? r.json() : null))
          .then((cData) => {
            if (cData?.ok && Array.isArray(cData.campaigns)) {
              setCampaignsList(cData.campaigns);
            }
          })
          .catch(() => {});
        router.refresh();
      }
    } catch {
      setLoginError('Network error while signing in.');
    } finally {
      setIsLoggingIn(false);
    }
  };

  const handleForgotRequest = async (e: React.FormEvent) => {
    e.preventDefault();
    setRecoveryError('');
    setRecoveryInfo('');

    const normalized = recoveryEmail.trim().toLowerCase();
    if (!SAMNE_EMAIL_RE.test(normalized)) {
      setRecoveryError('Access restricted: only @samne.in official email accounts are permitted.');
      return;
    }

    setIsRecovering(true);
    try {
      const res = await fetch('/api/auth/forgot-password', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: normalized }),
      });
      const data = await res.json();
      if (!res.ok || !data.ok) {
        setRecoveryError(data.message || 'Unable to issue recovery code.');
      } else {
        setRecoveryInfo(data.message);
        setAuthView('forgot-reset');
      }
    } catch {
      setRecoveryError('Network error while requesting recovery code.');
    } finally {
      setIsRecovering(false);
    }
  };

  const handleResetPassword = async (e: React.FormEvent) => {
    e.preventDefault();
    setRecoveryError('');

    const normalized = recoveryEmail.trim().toLowerCase();
    if (!SAMNE_EMAIL_RE.test(normalized)) {
      setRecoveryError('Access restricted: only @samne.in official email accounts are permitted.');
      return;
    }
    if (!/^\d{6}$/.test(recoveryCode.trim())) {
      setRecoveryError('Please enter the 6-digit recovery code.');
      return;
    }
    if (resetNewPassword.trim().length < 8) {
      setRecoveryError('New passcode must be at least 8 characters long.');
      return;
    }
    if (resetNewPassword !== resetConfirmPassword) {
      setRecoveryError('New passcode and confirmation do not match.');
      return;
    }

    setIsRecovering(true);
    try {
      const res = await fetch('/api/auth/reset-password', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: normalized,
          code: recoveryCode.trim(),
          newPassword: resetNewPassword,
          confirmPassword: resetConfirmPassword,
        }),
      });
      const data = await res.json();
      if (!res.ok || !data.ok) {
        setRecoveryError(data.message || 'Invalid or expired recovery code.');
      } else {
        setEmail(normalized);
        setPassword('');
        setRecoveryCode('');
        setResetNewPassword('');
        setResetConfirmPassword('');
        setRecoveryInfo(data.message);
        setAuthView('login');
      }
    } catch {
      setRecoveryError('Network error while resetting passcode.');
    } finally {
      setIsRecovering(false);
    }
  };

  const handleChangePassword = async (e: React.FormEvent) => {
    e.preventDefault();
    setChangePwError('');
    setChangePwSuccess('');

    if (!currentPassword.trim()) {
      setChangePwError('Please enter your current passcode.');
      return;
    }
    if (newPassword.trim().length < 8) {
      setChangePwError('New passcode must be at least 8 characters long.');
      return;
    }
    if (newPassword !== confirmNewPassword) {
      setChangePwError('New passcode and confirmation do not match.');
      return;
    }

    setIsChangingPw(true);
    try {
      const res = await fetch('/api/auth/change-password', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          currentPassword,
          newPassword,
          confirmPassword: confirmNewPassword,
        }),
      });
      const data = await res.json();
      if (!res.ok || !data.ok) {
        setChangePwError(data.message || 'Unable to update passcode.');
      } else {
        setCurrentPassword('');
        setNewPassword('');
        setConfirmNewPassword('');
        setChangePwSuccess(data.message || 'Passcode updated successfully.');
      }
    } catch {
      setChangePwError('Network error while updating passcode.');
    } finally {
      setIsChangingPw(false);
    }
  };

  const handleLogout = async () => {
    await fetch('/api/auth/logout', { method: 'POST' });
    setSession(null);
    setPublishSuccess(null);
    setShowChangePassword(false);
    router.refresh();
  };

  const addSection = () => {
    setSections((prev) => [...prev, { id: `sec-${Date.now()}`, heading: '', body: '' }]);
  };

  const removeSection = (id: string) => {
    setSections((prev) => (prev.length > 1 ? prev.filter((item) => item.id !== id) : prev));
  };

  const updateSection = (id: string, field: 'heading' | 'body', value: string) => {
    setSections((prev) => prev.map((item) => (item.id === id ? { ...item, [field]: value } : item)));
  };

  const handlePublish = async (e: React.FormEvent) => {
    e.preventDefault();
    setPublishError('');
    setPublishSuccess(null);
    setIsPublishing(true);

    try {
      const keyTakeaways = takeawaysText
        .split('\n')
        .map((line) => line.trim())
        .filter(Boolean);

      const formattedSections = sections
        .map((s) => ({
          heading: s.heading.trim(),
          body: s.body
            .split(/\n+/)
            .map((p) => p.trim())
            .filter(Boolean),
        }))
        .filter((s) => s.heading && s.body.length > 0);

      const res = await fetch('/api/insights', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          title: title.trim(),
          category,
          readTime: readTime.trim() || '4 min read',
          coverImage,
          excerpt: excerpt.trim(),
          keyTakeaways,
          sections: formattedSections,
        }),
      });

      const data = await res.json();
      if (!res.ok || !data.ok) {
        setPublishError(data.message || 'Unable to publish insight.');
      } else {
        setPublishSuccess(data.article);
        setPublishedPosts((prev) => [data.article, ...prev]);
        setTitle('');
        setExcerpt('');
        setTakeawaysText('');
        setSections([{ id: `sec-${Date.now()}`, heading: '', body: '' }]);
        setShowPreview(false);
        router.refresh();
      }
    } catch {
      setPublishError('Network error while publishing post.');
    } finally {
      setIsPublishing(false);
    }
  };

  const handleDeletePublished = async (slug: string) => {
    setDeleteError('');
    setDeletingSlug(slug);
    try {
      const res = await fetch(`/api/insights/${encodeURIComponent(slug)}`, { method: 'DELETE' });
      if (res.ok) {
        setPublishedPosts((prev) => prev.filter((item) => item.slug !== slug));
        if (publishSuccess?.slug === slug) setPublishSuccess(null);
        setConfirmDeleteSlug(null);
        router.refresh();
      } else {
        const data = await res.json().catch(() => ({}));
        setDeleteError(data.message || 'Unable to delete post.');
      }
    } catch {
      setDeleteError('Network error while deleting post.');
    } finally {
      setDeletingSlug(null);
    }
  };

  const handlePublishCampaign = async (e: React.FormEvent) => {
    e.preventDefault();
    setCsPublishError('');
    setCsPublishSuccess(null);
    setIsCsPublishing(true);

    try {
      const learnings = csLearningsText
        .split('\n')
        .map((line) => line.trim())
        .filter(Boolean);

      const metrics =
        csMetricLabel.trim() && csMetricValue.trim()
          ? [
              {
                label: csMetricLabel.trim(),
                value: csMetricValue.trim(),
                description: `Verified outcome across ${csLocation.trim() || 'Mumbai Western Suburbs'}`,
              },
            ]
          : undefined;

      const res = await fetch('/api/campaigns', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          title: csTitle,
          client: csClient,
          category: csCategory,
          status: csStatus,
          coverImage: csCoverImage,
          location: csLocation,
          vehicleCount: csVehicleCount,
          duration: csDuration,
          summary: csSummary,
          learnings,
          metrics,
        }),
      });

      const data = await res.json();
      if (!res.ok || !data.ok) {
        setCsPublishError(data.message || 'Unable to publish case study.');
      } else {
        setCsPublishSuccess(data.campaign);
        setCampaignsList((prev) => [data.campaign, ...prev]);
        setCsTitle('');
        setCsClient('');
        setCsSummary('');
        setCsLearningsText('');
        setCsMetricLabel('');
        setCsMetricValue('');
        router.refresh();
      }
    } catch {
      setCsPublishError('Network error while publishing case study.');
    } finally {
      setIsCsPublishing(false);
    }
  };

  const handleDeleteCampaign = async (slug: string) => {
    setCsDeleteError('');
    setCsDeletingSlug(slug);
    try {
      const res = await fetch(`/api/campaigns/${encodeURIComponent(slug)}`, { method: 'DELETE' });
      if (res.ok) {
        setCampaignsList((prev) => prev.filter((item) => item.slug !== slug));
        if (csPublishSuccess?.slug === slug) setCsPublishSuccess(null);
        setCsConfirmDeleteSlug(null);
        router.refresh();
      } else {
        const data = await res.json().catch(() => ({}));
        setCsDeleteError(data.message || 'Unable to delete case study.');
      }
    } catch {
      setCsDeleteError('Network error while deleting case study.');
    } finally {
      setCsDeletingSlug(null);
    }
  };

  if (!session) {
    return (
      <section className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8 max-w-xl mx-auto">
        <Card variant="dark" glowing className="p-6 sm:p-10 space-y-6">
          <div className="space-y-3">
            <Badge variant="yellow" size="md" dot>
              Samne Team Portal
            </Badge>
            <h1 className="text-display-lg font-bold text-samne-white">
              {authView === 'login' ? (
                <>
                  Official <span className="text-samne-yellow">Login</span>
                </>
              ) : (
                <>
                  Reset <span className="text-samne-yellow">Passcode</span>
                </>
              )}
            </h1>
            <p className="text-body-sm text-samne-muted leading-relaxed">
              {authView === 'login'
                ? 'Sign in with an authorized @samne.in official account (dillan@samne.in or pranjal@samne.in) to publish and manage Insights articles.'
                : 'Recover access to your @samne.in official account using a single-use 6-digit recovery code.'}
            </p>
          </div>

          {recoveryInfo && authView === 'login' && (
            <div
              role="status"
              className="rounded-lg border border-samne-yellow/60 bg-samne-yellowLight p-3 text-body-xs font-medium text-samne-offwhite"
            >
              {recoveryInfo}
            </div>
          )}

          {authView === 'login' && (
            <form noValidate onSubmit={handleLogin} className="space-y-4">
              <Input
                label="Official Email"
                type="email"
                placeholder="dillan@samne.in"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (emailError) setEmailError('');
                  if (loginError) setLoginError('');
                }}
                error={emailError}
                required
              />

              <PasscodeField
                label="Official Passcode"
                value={password}
                onChange={(val) => {
                  setPassword(val);
                  if (passwordError) setPasswordError('');
                  if (loginError) setLoginError('');
                }}
                placeholder="Enter Samne portal passcode"
                error={passwordError}
                helperText="Uses your Samne official portal passcode (not your Google password)."
              />

              {loginError && (
                <div
                  role="alert"
                  className="rounded-lg border border-samne-yellow/60 bg-samne-yellowLight p-3 text-body-xs font-medium text-samne-yellow"
                >
                  {loginError}
                </div>
              )}

              <Button
                type="submit"
                variant="primary"
                size="lg"
                fullWidth
                disabled={isLoggingIn}
                iconLeft={<Lock className="w-4 h-4" />}
              >
                {isLoggingIn ? 'Signing In...' : 'Sign In to Official Publisher'}
              </Button>

              <div className="pt-1 text-center">
                <button
                  type="button"
                  onClick={() => {
                    setRecoveryEmail(email);
                    setRecoveryError('');
                    setRecoveryInfo('');
                    setAuthView('forgot-request');
                  }}
                  className="min-h-[44px] inline-flex items-center justify-center px-3 text-body-xs font-semibold text-samne-muted hover:text-samne-yellow transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-samne-yellow rounded"
                >
                  Forgot passcode?
                </button>
              </div>
            </form>
          )}

          {authView === 'forgot-request' && (
            <form noValidate onSubmit={handleForgotRequest} className="space-y-4">
              <Input
                label="Official Email"
                type="email"
                placeholder="pranjal@samne.in"
                value={recoveryEmail}
                onChange={(e) => {
                  setRecoveryEmail(e.target.value);
                  if (recoveryError) setRecoveryError('');
                }}
                error={recoveryError}
                required
              />

              <Button
                type="submit"
                variant="primary"
                size="lg"
                fullWidth
                disabled={isRecovering}
                iconLeft={<KeyRound className="w-4 h-4" />}
              >
                {isRecovering ? 'Sending Code...' : 'Send 6-Digit Recovery Code'}
              </Button>

              <div className="flex items-center justify-between pt-1">
                <button
                  type="button"
                  onClick={() => {
                    setRecoveryError('');
                    setAuthView('login');
                  }}
                  className="min-h-[44px] inline-flex items-center gap-1.5 px-2 text-body-xs font-semibold text-samne-muted hover:text-samne-yellow transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-samne-yellow rounded"
                >
                  <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Back to Sign In</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setRecoveryError('');
                    setAuthView('forgot-reset');
                  }}
                  className="min-h-[44px] inline-flex items-center px-2 text-body-xs font-semibold text-samne-yellow hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-samne-yellow rounded"
                >
                  Already have a code?
                </button>
              </div>
            </form>
          )}

          {authView === 'forgot-reset' && (
            <form noValidate onSubmit={handleResetPassword} className="space-y-4">
              {recoveryInfo && (
                <div
                  role="status"
                  className="rounded-lg border border-samne-yellow/50 bg-samne-yellowLight p-3 text-body-xs text-samne-offwhite leading-relaxed"
                >
                  {recoveryInfo}
                </div>
              )}

              <Input
                label="Official Email"
                type="email"
                placeholder="pranjal@samne.in"
                value={recoveryEmail}
                onChange={(e) => {
                  setRecoveryEmail(e.target.value);
                  if (recoveryError) setRecoveryError('');
                }}
                required
              />
              <Input
                label="6-Digit Recovery Code"
                type="text"
                inputMode="numeric"
                placeholder="123456"
                value={recoveryCode}
                onChange={(e) => {
                  setRecoveryCode(e.target.value);
                  if (recoveryError) setRecoveryError('');
                }}
                required
              />
              <PasscodeField
                label="New Passcode"
                value={resetNewPassword}
                onChange={(val) => {
                  setResetNewPassword(val);
                  if (recoveryError) setRecoveryError('');
                }}
                placeholder="Minimum 8 characters"
              />
              <PasscodeField
                label="Confirm New Passcode"
                value={resetConfirmPassword}
                onChange={(val) => {
                  setResetConfirmPassword(val);
                  if (recoveryError) setRecoveryError('');
                }}
                placeholder="Re-enter new passcode"
                error={recoveryError}
              />

              <Button type="submit" variant="primary" size="lg" fullWidth disabled={isRecovering}>
                {isRecovering ? 'Resetting Passcode...' : 'Reset Passcode'}
              </Button>

              <button
                type="button"
                onClick={() => {
                  setRecoveryError('');
                  setAuthView('login');
                }}
                className="min-h-[44px] inline-flex items-center gap-1.5 px-2 text-body-xs font-semibold text-samne-muted hover:text-samne-yellow transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-samne-yellow rounded"
              >
                <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Back to Sign In</span>
              </button>
            </form>
          )}
        </Card>
      </section>
    );
  }

  const previewTakeaways = takeawaysText
    .split('\n')
    .map((t) => t.trim())
    .filter(Boolean);

  return (
    <section className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto space-y-8">
      {/* Authenticated Official Header */}
      <Card variant="dark" className="p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-samne-yellow/40">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-samne-yellow" aria-hidden="true" />
            <span className="text-body-xs font-semibold uppercase tracking-wider text-samne-yellow">
              Authenticated Samne Official
            </span>
          </div>
          <h1 className="text-heading-h2 font-bold text-samne-white">
            {session.name} <span className="text-body-sm font-normal text-samne-muted">({session.email})</span>
          </h1>
          <p className="text-body-xs text-samne-muted">{session.role}</p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <Button
            type="button"
            variant="outline"
            size="md"
            onClick={() => {
              setShowChangePassword((prev) => !prev);
              setChangePwError('');
              setChangePwSuccess('');
            }}
            iconLeft={<KeyRound className="w-4 h-4 text-samne-yellow" />}
          >
            {showChangePassword ? 'Hide Passcode Settings' : 'Change Passcode'}
          </Button>
          <Button href="/insights" variant="outline" size="md" iconRight={<ArrowRight className="w-4 h-4" />}>
            View Live Insights
          </Button>
          <Button
            type="button"
            variant="ghost"
            size="md"
            onClick={handleLogout}
            iconLeft={<LogOut className="w-4 h-4 text-samne-yellow" />}
          >
            Sign Out
          </Button>
        </div>
      </Card>

      {/* Change Password Panel */}
      {showChangePassword && (
        <Card variant="dark" className="p-6 sm:p-8 space-y-5 border-samne-yellow/40">
          <div className="space-y-1 border-b border-samne-border/70 pb-4">
            <h2 className="text-heading-h3 font-bold text-samne-white">
              Change Official Passcode
            </h2>
            <p className="text-body-xs text-samne-muted">
              Updates the passcode only for <span className="text-samne-offwhite font-semibold">{session.email}</span>.
            </p>
          </div>

          <form noValidate onSubmit={handleChangePassword} className="grid grid-cols-1 md:grid-cols-3 gap-4 items-start">
            <PasscodeField
              label="Current Passcode"
              value={currentPassword}
              onChange={(val) => {
                setCurrentPassword(val);
                if (changePwError) setChangePwError('');
              }}
              placeholder="Current passcode"
            />
            <PasscodeField
              label="New Passcode"
              value={newPassword}
              onChange={(val) => {
                setNewPassword(val);
                if (changePwError) setChangePwError('');
              }}
              placeholder="Minimum 8 characters"
            />
            <PasscodeField
              label="Confirm New Passcode"
              value={confirmNewPassword}
              onChange={(val) => {
                setConfirmNewPassword(val);
                if (changePwError) setChangePwError('');
              }}
              placeholder="Re-enter new passcode"
            />

            <div className="md:col-span-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-2">
              <div>
                {changePwError && (
                  <p role="alert" className="text-body-xs font-medium text-samne-yellow">
                    {changePwError}
                  </p>
                )}
                {changePwSuccess && (
                  <p role="status" className="text-body-xs font-medium text-samne-offwhite">
                    {changePwSuccess}
                  </p>
                )}
              </div>
              <Button type="submit" variant="primary" size="md" disabled={isChangingPw}>
                {isChangingPw ? 'Updating...' : 'Update Passcode'}
              </Button>
            </div>
          </form>
        </Card>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Blog Composer */}
        <div className="lg:col-span-8">
          <Card variant="dark" className="p-6 sm:p-8 space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-samne-border/70 pb-4">
              <div className="flex items-center gap-2">
                <FilePlus2 className="w-5 h-5 text-samne-yellow" aria-hidden="true" />
                <h2 className="text-heading-h3 font-bold text-samne-white">Publish New Insight Post</h2>
              </div>
              <button
                type="button"
                onClick={() => setShowPreview((prev) => !prev)}
                className="min-h-[44px] inline-flex items-center gap-2 px-3.5 py-2 rounded-lg border border-samne-border bg-samne-card text-xs font-semibold text-samne-offwhite hover:border-samne-yellow hover:text-samne-yellow transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-samne-yellow"
              >
                <Eye className="w-4 h-4 text-samne-yellow" aria-hidden="true" />
                <span>{showPreview ? 'Back to Editor' : 'Preview Article'}</span>
              </button>
            </div>

            {publishSuccess && (
              <div className="rounded-xl border border-samne-yellow/60 bg-samne-yellowLight p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-5 h-5 text-samne-yellow shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <p className="text-body-sm font-bold text-samne-white">
                      Published: {publishSuccess.title}
                    </p>
                    <p className="text-body-xs text-samne-muted">
                      Now live on /insights and /insights/{publishSuccess.slug}
                    </p>
                  </div>
                </div>
                <Link
                  href={`/insights/${publishSuccess.slug}`}
                  className="min-h-[44px] inline-flex items-center gap-1.5 text-body-xs font-bold text-samne-yellow hover:underline shrink-0"
                >
                  <span>Open Post</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            )}

            {showPreview ? (
              <div className="space-y-6 rounded-xl border border-samne-border bg-samne-bg p-6">
                <Badge variant="yellow" size="sm">
                  {category}
                </Badge>
                <h3 className="text-heading-h2 font-bold text-samne-white">
                  {title || 'Untitled Insight Article'}
                </h3>
                <p className="text-body-sm text-samne-muted leading-relaxed">
                  {excerpt || 'Article excerpt preview will appear here.'}
                </p>
                <div className="pt-3 border-t border-samne-border/70">
                  <p className="text-body-xs font-bold text-samne-white">{session.name}</p>
                  <p className="text-[11px] text-samne-muted">{session.role}</p>
                </div>
                {previewTakeaways.length > 0 && (
                  <div className="rounded-lg bg-samne-card border border-samne-border p-4 space-y-2">
                    <span className="text-body-xs font-bold uppercase tracking-wider text-samne-yellow">
                      Key Takeaways
                    </span>
                    <ul className="space-y-1.5 text-body-xs text-samne-offwhite">
                      {previewTakeaways.map((item) => (
                        <li key={item}>• {item}</li>
                      ))}
                    </ul>
                  </div>
                )}
                <div className="space-y-4">
                  {sections.map((sec) => (
                    <div key={sec.id} className="space-y-1.5">
                      <h4 className="text-heading-h4 font-bold text-samne-white">
                        {sec.heading || 'Section Heading'}
                      </h4>
                      <p className="text-body-sm text-samne-offwhite whitespace-pre-line">
                        {sec.body || 'Section body paragraphs...'}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            ) : (
              <form onSubmit={handlePublish} className="space-y-5">
                <Input
                  label="Article Title"
                  placeholder="e.g. Mumbai Western Suburbs Nighttime QR Patterns"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  required
                />

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div className="space-y-1.5">
                    <label htmlFor={categoryId} className="block text-body-xs font-medium text-samne-offwhite">
                      Category
                    </label>
                    <select
                      id={categoryId}
                      value={category}
                      onChange={(e) => setCategory(e.target.value as InsightCategory)}
                      className="w-full min-h-[44px] rounded-md bg-samne-dark border border-samne-border px-3.5 py-2.5 text-body-sm text-samne-white focus:outline-none focus:border-samne-yellow focus-visible:ring-2 focus-visible:ring-samne-yellow"
                    >
                      {CATEGORIES.map((cat) => (
                        <option key={cat} value={cat}>
                          {cat}
                        </option>
                      ))}
                    </select>
                  </div>

                  <Input
                    label="Read Time"
                    placeholder="4 min read"
                    value={readTime}
                    onChange={(e) => setReadTime(e.target.value)}
                  />

                  <div className="space-y-1.5">
                    <label htmlFor={coverId} className="block text-body-xs font-medium text-samne-offwhite">
                      Cover Image
                    </label>
                    <select
                      id={coverId}
                      value={coverImage}
                      onChange={(e) => setCoverImage(e.target.value)}
                      className="w-full min-h-[44px] rounded-md bg-samne-dark border border-samne-border px-3.5 py-2.5 text-body-sm text-samne-white focus:outline-none focus:border-samne-yellow focus-visible:ring-2 focus-visible:ring-samne-yellow"
                    >
                      {COVER_OPTIONS.map((opt) => (
                        <option key={opt.value} value={opt.value}>
                          {opt.label}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <Textarea
                  label="Excerpt"
                  placeholder="Concise 1 to 2 sentence summary shown on /insights cards..."
                  rows={3}
                  value={excerpt}
                  onChange={(e) => setExcerpt(e.target.value)}
                  required
                />

                <Textarea
                  label="Key Takeaways (one per line)"
                  placeholder="50-auto pilots cover Mumbai Western Suburbs.&#10;Evening rides drive high QR visibility."
                  rows={3}
                  value={takeawaysText}
                  onChange={(e) => setTakeawaysText(e.target.value)}
                />

                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-body-xs font-semibold uppercase tracking-wider text-samne-yellow">
                      Article Body Sections
                    </span>
                    <button
                      type="button"
                      onClick={addSection}
                      className="min-h-[44px] inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-samne-border bg-samne-card text-xs font-semibold text-samne-yellow hover:border-samne-yellow transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-samne-yellow"
                    >
                      <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Add Section</span>
                    </button>
                  </div>

                  {sections.map((sec, idx) => (
                    <div
                      key={sec.id}
                      className="rounded-xl border border-samne-border bg-samne-bg p-4 space-y-3"
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-body-xs font-semibold text-samne-muted">
                          Section {idx + 1}
                        </span>
                        {sections.length > 1 && (
                          <button
                            type="button"
                            onClick={() => removeSection(sec.id)}
                            className="min-h-[44px] px-2 inline-flex items-center gap-1 text-body-xs text-samne-muted hover:text-samne-yellow focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-samne-yellow rounded"
                          >
                            <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                            <span>Remove</span>
                          </button>
                        )}
                      </div>
                      <Input
                        label="Section Heading"
                        placeholder="e.g. Why Eye-Level Placement Works"
                        value={sec.heading}
                        onChange={(e) => updateSection(sec.id, 'heading', e.target.value)}
                        required
                      />
                      <Textarea
                        label="Section Paragraphs"
                        placeholder="Write one or more paragraphs separated by blank lines..."
                        rows={4}
                        value={sec.body}
                        onChange={(e) => updateSection(sec.id, 'body', e.target.value)}
                        required
                      />
                    </div>
                  ))}
                </div>

                {publishError && (
                  <div
                    role="alert"
                    className="rounded-lg border border-samne-yellow/60 bg-samne-yellowLight p-3 text-body-xs font-medium text-samne-yellow"
                  >
                    {publishError}
                  </div>
                )}

                <Button type="submit" variant="primary" size="lg" disabled={isPublishing}>
                  {isPublishing ? 'Publishing...' : 'Publish to Insights'}
                </Button>
              </form>
            )}
          </Card>
        </div>

        {/* Published Dynamic Posts Sidebar with 2-step Delete confirmation */}
        <div className="lg:col-span-4 space-y-4">
          <Card variant="dark" className="p-6 space-y-4">
            <h2 className="text-heading-h4 font-bold text-samne-white">
              Published Team Posts ({publishedPosts.length})
            </h2>
            {deleteError && (
              <p role="alert" className="text-body-xs font-medium text-samne-yellow">
                {deleteError}
              </p>
            )}
            {publishedPosts.length === 0 ? (
              <p className="text-body-xs text-samne-muted leading-relaxed">
                No custom posts published yet. Built-in field notes are active on /insights, and any post you publish here will appear at the top of the feed.
              </p>
            ) : (
              <ul className="space-y-3">
                {publishedPosts.map((post) => {
                  const isConfirming = confirmDeleteSlug === post.slug;
                  const isDeleting = deletingSlug === post.slug;
                  return (
                    <li
                      key={post.slug}
                      className="rounded-lg border border-samne-border bg-samne-card p-3.5 space-y-2.5"
                    >
                      <Link
                        href={`/insights/${post.slug}`}
                        className="block text-body-xs font-bold text-samne-white hover:text-samne-yellow transition-colors"
                      >
                        {post.title}
                      </Link>
                      <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] text-samne-muted">
                        <span>{post.publishedAt}</span>
                        {isConfirming ? (
                          <div className="flex items-center gap-2">
                            <button
                              type="button"
                              disabled={isDeleting}
                              onClick={() => handleDeletePublished(post.slug)}
                              className="min-h-[44px] px-3 rounded-md bg-samne-yellow text-samne-bg font-bold hover:bg-samne-yellowHover transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-samne-yellow"
                            >
                              {isDeleting ? 'Deleting...' : 'Confirm Delete'}
                            </button>
                            <button
                              type="button"
                              onClick={() => setConfirmDeleteSlug(null)}
                              className="min-h-[44px] px-2.5 rounded-md border border-samne-border text-samne-offwhite hover:border-samne-yellow transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-samne-yellow"
                            >
                              Cancel
                            </button>
                          </div>
                        ) : (
                          <button
                            type="button"
                            onClick={() => setConfirmDeleteSlug(post.slug)}
                            className="min-h-[44px] px-2.5 inline-flex items-center gap-1 rounded-md text-samne-muted hover:text-samne-yellow transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-samne-yellow"
                          >
                            <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                            <span>Delete</span>
                          </button>
                        )}
                      </div>
                    </li>
                  );
                })}
              </ul>
            )}
          </Card>
        </div>
      </div>

      {/* Case Studies Publisher & Management */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start pt-4 border-t border-samne-border/70">
        <div className="lg:col-span-8">
          <Card variant="dark" className="p-6 sm:p-8 space-y-6">
            <div className="flex items-center gap-2.5">
              <FilePlus2 className="w-5 h-5 text-samne-yellow" aria-hidden="true" />
              <h2 className="text-heading-h3 font-bold text-samne-white">
                Publish New Case Study
              </h2>
            </div>

            {csPublishSuccess && (
              <div className="rounded-xl border border-samne-yellow/60 bg-samne-yellowLight p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-5 h-5 text-samne-yellow shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <p className="text-body-sm font-bold text-samne-white">
                      Published: {csPublishSuccess.title}
                    </p>
                    <p className="text-body-xs text-samne-muted">
                      Now live on /campaigns and /campaigns/{csPublishSuccess.slug}
                    </p>
                  </div>
                </div>
                <Link
                  href={`/campaigns/${csPublishSuccess.slug}`}
                  className="min-h-[44px] inline-flex items-center gap-1.5 text-body-xs font-bold text-samne-yellow hover:underline shrink-0"
                >
                  <span>Open Case Study</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </Link>
              </div>
            )}

            <form onSubmit={handlePublishCampaign} className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <Input
                  label="Case Study Title"
                  placeholder="e.g. Bandra Evening Commute Launch"
                  value={csTitle}
                  onChange={(e) => setCsTitle(e.target.value)}
                  required
                />
                <Input
                  label="Client / Brand"
                  placeholder="e.g. Urban Coffee Co."
                  value={csClient}
                  onChange={(e) => setCsClient(e.target.value)}
                  required
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="space-y-1.5">
                  <label htmlFor={csCategoryId} className="block text-body-xs font-medium text-samne-offwhite">
                    Category
                  </label>
                  <select
                    id={csCategoryId}
                    value={csCategory}
                    onChange={(e) => setCsCategory(e.target.value as CampaignCategory)}
                    className="w-full min-h-[44px] rounded-md bg-samne-dark border border-samne-border px-3.5 py-2.5 text-body-sm text-samne-white focus:outline-none focus:border-samne-yellow focus-visible:ring-2 focus-visible:ring-samne-yellow"
                  >
                    {CAMPAIGN_CATEGORIES.map((cat) => (
                      <option key={cat} value={cat}>
                        {cat}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="space-y-1.5">
                  <label htmlFor={csStatusId} className="block text-body-xs font-medium text-samne-offwhite">
                    Status
                  </label>
                  <select
                    id={csStatusId}
                    value={csStatus}
                    onChange={(e) => setCsStatus(e.target.value as Campaign['status'])}
                    className="w-full min-h-[44px] rounded-md bg-samne-dark border border-samne-border px-3.5 py-2.5 text-body-sm text-samne-white focus:outline-none focus:border-samne-yellow focus-visible:ring-2 focus-visible:ring-samne-yellow"
                  >
                    {CAMPAIGN_STATUSES.map((st) => (
                      <option key={st} value={st}>
                        {st}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="space-y-1.5">
                  <label htmlFor={csCoverId} className="block text-body-xs font-medium text-samne-offwhite">
                    Cover Image
                  </label>
                  <select
                    id={csCoverId}
                    value={csCoverImage}
                    onChange={(e) => setCsCoverImage(e.target.value)}
                    className="w-full min-h-[44px] rounded-md bg-samne-dark border border-samne-border px-3.5 py-2.5 text-body-sm text-samne-white focus:outline-none focus:border-samne-yellow focus-visible:ring-2 focus-visible:ring-samne-yellow"
                  >
                    {COVER_OPTIONS.map((opt) => (
                      <option key={opt.value} value={opt.value}>
                        {opt.label}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <Input
                  label="Corridor / Location"
                  placeholder="Mumbai Western Suburbs"
                  value={csLocation}
                  onChange={(e) => setCsLocation(e.target.value)}
                />
                <Input
                  label="Fleet Size"
                  placeholder="50 Auto-Rickshaws"
                  value={csVehicleCount}
                  onChange={(e) => setCsVehicleCount(e.target.value)}
                />
                <Input
                  label="Duration"
                  placeholder="30 Days"
                  value={csDuration}
                  onChange={(e) => setCsDuration(e.target.value)}
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <Input
                  label="Headline Metric Label (Optional)"
                  placeholder="e.g. Verified QR Scans"
                  value={csMetricLabel}
                  onChange={(e) => setCsMetricLabel(e.target.value)}
                />
                <Input
                  label="Headline Metric Value (Optional)"
                  placeholder="e.g. 800+"
                  value={csMetricValue}
                  onChange={(e) => setCsMetricValue(e.target.value)}
                />
              </div>

              <Textarea
                label="Campaign Summary"
                placeholder="Describe the inside-cabin deployment, corridor coverage, and verified commuter impact..."
                rows={3}
                value={csSummary}
                onChange={(e) => setCsSummary(e.target.value)}
                required
              />

              <Textarea
                label="Key Learnings (one per line)"
                placeholder="Backlit eye-level placement sustained commuter recall.&#10;Geotagged installation proof verified fleet coverage."
                rows={3}
                value={csLearningsText}
                onChange={(e) => setCsLearningsText(e.target.value)}
              />

              {csPublishError && (
                <div
                  role="alert"
                  className="rounded-lg border border-samne-yellow/60 bg-samne-yellowLight p-3 text-body-xs font-medium text-samne-yellow"
                >
                  {csPublishError}
                </div>
              )}

              <Button type="submit" variant="primary" size="lg" disabled={isCsPublishing}>
                {isCsPublishing ? 'Publishing...' : 'Publish to Campaigns'}
              </Button>
            </form>
          </Card>
        </div>

        {/* Manage Case Studies Sidebar with 2-step Delete confirmation */}
        <div className="lg:col-span-4 space-y-4">
          <Card variant="dark" className="p-6 space-y-4">
            <h2 className="text-heading-h4 font-bold text-samne-white">
              Manage Case Studies ({campaignsList.length})
            </h2>
            {csDeleteError && (
              <p role="alert" className="text-body-xs font-medium text-samne-yellow">
                {csDeleteError}
              </p>
            )}
            {campaignsList.length === 0 ? (
              <p className="text-body-xs text-samne-muted leading-relaxed">
                No active case studies. Publish a campaign case study using the form to display it on /campaigns.
              </p>
            ) : (
              <ul className="space-y-3">
                {campaignsList.map((campaign) => {
                  const isConfirming = csConfirmDeleteSlug === campaign.slug;
                  const isDeleting = csDeletingSlug === campaign.slug;
                  return (
                    <li
                      key={campaign.slug}
                      className="rounded-lg border border-samne-border bg-samne-card p-3.5 space-y-2.5"
                    >
                      <Link
                        href={`/campaigns/${campaign.slug}`}
                        className="block text-body-xs font-bold text-samne-white hover:text-samne-yellow transition-colors"
                      >
                        {campaign.title}
                      </Link>
                      <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] text-samne-muted">
                        <span>
                          {campaign.client} · {campaign.vehicleCount}
                        </span>
                        {isConfirming ? (
                          <div className="flex items-center gap-2">
                            <button
                              type="button"
                              disabled={isDeleting}
                              onClick={() => handleDeleteCampaign(campaign.slug)}
                              className="min-h-[44px] px-3 rounded-md bg-samne-yellow text-samne-bg font-bold hover:bg-samne-yellowHover transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-samne-yellow"
                            >
                              {isDeleting ? 'Deleting...' : 'Confirm Delete'}
                            </button>
                            <button
                              type="button"
                              onClick={() => setCsConfirmDeleteSlug(null)}
                              className="min-h-[44px] px-2.5 rounded-md border border-samne-border text-samne-offwhite hover:border-samne-yellow transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-samne-yellow"
                            >
                              Cancel
                            </button>
                          </div>
                        ) : (
                          <button
                            type="button"
                            onClick={() => setCsConfirmDeleteSlug(campaign.slug)}
                            className="min-h-[44px] px-2.5 inline-flex items-center gap-1 rounded-md text-samne-muted hover:text-samne-yellow transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-samne-yellow"
                          >
                            <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                            <span>Delete</span>
                          </button>
                        )}
                      </div>
                    </li>
                  );
                })}
              </ul>
            )}
          </Card>
        </div>
      </div>
    </section>
  );
}
