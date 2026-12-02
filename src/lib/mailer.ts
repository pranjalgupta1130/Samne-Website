export interface RecoveryEmailParams {
  to: string;
  code: string;
}

export interface ContactEnquiryEmailParams {
  referenceId: string;
  name: string;
  brand: string;
  email: string;
  phone: string;
  corridors: string[];
  fleetTier: string;
  duration: string;
  contextTag?: string;
  notes?: string;
}

export interface MailSendResult {
  ok: boolean;
  mode: 'resend' | 'local-terminal' | 'unconfigured' | 'error';
  status?: number;
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function getResendConfig() {
  return {
    apiKey: process.env.RESEND_API_KEY?.trim() || '',
    fromEmail: process.env.RESEND_FROM_EMAIL?.trim() || 'Samne <noreply@samne.in>',
    notificationEmail: process.env.CONTACT_NOTIFICATION_EMAIL?.trim() || 'dillan@samne.in',
    endpoint: process.env.RESEND_API_URL?.trim() || 'https://api.resend.com/emails',
  };
}

export async function sendRecoveryCodeEmail({
  to,
  code,
}: RecoveryEmailParams): Promise<MailSendResult> {
  const { apiKey, fromEmail, endpoint } = getResendConfig();

  if (!apiKey) {
    if (process.env.VERCEL === '1') {
      return { ok: false, mode: 'unconfigured', status: 503 };
    }
    console.info(`[Samne Official Recovery] 6-digit code for ${to}: ${code} (valid 15m)`);
    return { ok: true, mode: 'local-terminal' };
  }

  const text = [
    'Samne Official Portal Passcode Recovery',
    '',
    `Your single-use 6-digit recovery code is: ${code}`,
    '',
    'This code expires in 15 minutes. If you did not request this reset, you can ignore this email.',
  ].join('\n');

  const html = [
    '<div style="font-family:sans-serif;background:#050505;color:#F5F5F5;padding:24px;border-radius:12px;">',
    '<h2 style="color:#F9D447;margin:0 0 12px;">Samne Official Portal Recovery</h2>',
    '<p style="margin:0 0 16px;">Use the single-use 6-digit recovery code below to reset your portal passcode:</p>',
    `<p style="font-size:28px;font-weight:700;letter-spacing:6px;color:#F9D447;margin:0 0 16px;">${escapeHtml(code)}</p>`,
    '<p style="color:#A6A6A6;font-size:13px;margin:0;">This code expires in 15 minutes. If you did not request this reset, please ignore this email.</p>',
    '</div>',
  ].join('');

  try {
    const res = await fetch(endpoint, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: fromEmail,
        to: [to],
        subject: 'Samne Official Portal Passcode Recovery Code',
        text,
        html,
      }),
    });

    if (!res.ok) {
      return { ok: false, mode: 'error', status: 502 };
    }
    return { ok: true, mode: 'resend' };
  } catch {
    return { ok: false, mode: 'error', status: 502 };
  }
}

export async function sendContactEnquiryEmail(
  params: ContactEnquiryEmailParams
): Promise<MailSendResult> {
  const { apiKey, fromEmail, notificationEmail, endpoint } = getResendConfig();

  const coverage = params.corridors.join(', ') || 'Mumbai Western Suburbs';
  const fleet = params.fleetTier || 'Starter Pilot (50 Autos)';
  const duration = params.duration || '1 Month (30 Days)';

  if (!apiKey) {
    if (process.env.VERCEL === '1') {
      return { ok: false, mode: 'unconfigured', status: 503 };
    }
    console.info(
      `[Samne Local Enquiry] ${params.referenceId} | ${params.brand} (${params.name}, ${params.email}, ${params.phone}) | ${fleet} | ${duration}`
    );
    return { ok: true, mode: 'local-terminal' };
  }

  const text = [
    `Reference: ${params.referenceId}`,
    `Name: ${params.name}`,
    `Brand / Agency: ${params.brand}`,
    `Work Email: ${params.email}`,
    `Phone / WhatsApp: ${params.phone}`,
    `Coverage: ${coverage}`,
    `Fleet Tier: ${fleet}`,
    `Duration: ${duration}`,
    params.contextTag ? `Context: ${params.contextTag}` : '',
    params.notes ? `\nNotes:\n${params.notes}` : '',
  ]
    .filter(Boolean)
    .join('\n');

  const html = [
    '<div style="font-family:sans-serif;background:#050505;color:#F5F5F5;padding:24px;border-radius:12px;">',
    `<h2 style="color:#F9D447;margin:0 0 12px;">New Samne Pilot Enquiry: ${escapeHtml(params.brand)}</h2>`,
    `<p style="margin:0 0 6px;"><strong>Reference:</strong> ${escapeHtml(params.referenceId)}</p>`,
    `<p style="margin:0 0 6px;"><strong>Name:</strong> ${escapeHtml(params.name)}</p>`,
    `<p style="margin:0 0 6px;"><strong>Work Email:</strong> ${escapeHtml(params.email)}</p>`,
    `<p style="margin:0 0 6px;"><strong>Phone / WhatsApp:</strong> ${escapeHtml(params.phone)}</p>`,
    `<p style="margin:0 0 6px;"><strong>Coverage:</strong> ${escapeHtml(coverage)}</p>`,
    `<p style="margin:0 0 6px;"><strong>Fleet Tier:</strong> ${escapeHtml(fleet)}</p>`,
    `<p style="margin:0 0 6px;"><strong>Duration:</strong> ${escapeHtml(duration)}</p>`,
    params.contextTag
      ? `<p style="margin:0 0 6px;"><strong>Context:</strong> ${escapeHtml(params.contextTag)}</p>`
      : '',
    params.notes
      ? `<p style="margin:12px 0 0;"><strong>Notes:</strong><br/>${escapeHtml(params.notes).replace(/\n/g, '<br/>')}</p>`
      : '',
    '</div>',
  ].join('');

  try {
    const res = await fetch(endpoint, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: fromEmail,
        to: [notificationEmail],
        reply_to: params.email,
        subject: `[Samne Pilot Brief] ${params.brand}: ${fleet}`,
        text,
        html,
      }),
    });

    if (!res.ok) {
      return { ok: false, mode: 'error', status: 502 };
    }
    return { ok: true, mode: 'resend' };
  } catch {
    return { ok: false, mode: 'error', status: 502 };
  }
}
