import { NextResponse } from 'next/server';
import nodemailer from 'nodemailer';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

const TO_LIST = ['apply@omaxstaffing.com', 'surennym@omaxstaffing.com'];
const MAX_BODY_BYTES = 10_000;
const RATE_LIMIT_MAX = 5;
const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000;
const RATE_LIMIT_MAP_MAX = 5_000;
const EMAIL_RE = /^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/;

// Best-effort in-memory rate limit per server instance.
const hits = new Map<string, number[]>();

function clientIp(req: Request) {
  const forwarded = req.headers.get('x-forwarded-for');
  if (forwarded) return forwarded.split(',')[0].trim().slice(0, 64);
  return req.headers.get('x-real-ip')?.slice(0, 64) || 'unknown';
}

function isRateLimited(ip: string) {
  const now = Date.now();
  if (hits.size > RATE_LIMIT_MAP_MAX) hits.clear();
  const recent = (hits.get(ip) || []).filter((t) => now - t < RATE_LIMIT_WINDOW_MS);
  if (recent.length >= RATE_LIMIT_MAX) {
    hits.set(ip, recent);
    return true;
  }
  recent.push(now);
  hits.set(ip, recent);
  return false;
}

function cleanSingleLine(value: string) {
  return value.replace(/[\r\n\t]+/g, ' ').replace(/\s+/g, ' ').trim();
}

function escapeHtml(value: string) {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function noStoreJson(body: unknown, status = 200) {
  return NextResponse.json(body, {
    status,
    headers: { 'Cache-Control': 'no-store' }
  });
}

export async function POST(req: Request) {
  // Only accept same-origin browser requests.
  const origin = req.headers.get('origin');
  if (origin) {
    try {
      const originHost = new URL(origin).host;
      if (originHost !== req.headers.get('host')) {
        return noStoreJson({ error: 'Request not allowed.' }, 403);
      }
    } catch {
      return noStoreJson({ error: 'Request not allowed.' }, 403);
    }
  } else {
    return noStoreJson({ error: 'Request not allowed.' }, 403);
  }

  if (!(req.headers.get('content-type') || '').toLowerCase().startsWith('application/json')) {
    return noStoreJson({ error: 'Invalid request.' }, 415);
  }

  const contentLength = Number(req.headers.get('content-length') || 0);
  if (contentLength > MAX_BODY_BYTES) {
    return noStoreJson({ error: 'Request too large.' }, 413);
  }

  let body: unknown;
  try {
    const raw = await req.text();
    if (raw.length > MAX_BODY_BYTES) {
      return noStoreJson({ error: 'Request too large.' }, 413);
    }
    body = JSON.parse(raw);
  } catch {
    return noStoreJson({ error: 'Invalid request.' }, 400);
  }

  if (!body || typeof body !== 'object' || Array.isArray(body)) {
    return noStoreJson({ error: 'Invalid request.' }, 400);
  }
  const data = body as Record<string, unknown>;

  // Honeypot: silently accept bots without sending anything
  if (typeof data.website === 'string' && data.website.trim() !== '') {
    return noStoreJson({ ok: true });
  }
  if (data.website !== undefined && typeof data.website !== 'string') {
    return noStoreJson({ error: 'Invalid request.' }, 400);
  }

  const name = typeof data.name === 'string' ? cleanSingleLine(data.name).slice(0, 120) : '';
  const email = typeof data.email === 'string' ? cleanSingleLine(data.email).slice(0, 160) : '';
  const message = typeof data.message === 'string' ? data.message.trim().slice(0, 5000) : '';
  let page = '';
  if (typeof data.page === 'string') {
    try {
      const parsed = new URL(data.page);
      if (parsed.protocol === 'https:' || parsed.protocol === 'http:') page = parsed.toString().slice(0, 500);
    } catch {
      page = '';
    }
  }

  if (name.length < 2) {
    return noStoreJson({ error: 'Please enter your name.' }, 400);
  }
  if (!EMAIL_RE.test(email)) {
    return noStoreJson({ error: 'Please enter a valid email.' }, 400);
  }
  if (message.length < 2) {
    return noStoreJson({ error: 'Please type your question.' }, 400);
  }
  // Reject control characters in the message body.
  if (/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/.test(message)) {
    return noStoreJson({ error: 'Invalid characters in message.' }, 400);
  }

  if (isRateLimited(clientIp(req))) {
    return NextResponse.json(
      { error: 'Too many messages. Please try again later.' },
      { status: 429, headers: { 'Cache-Control': 'no-store', 'Retry-After': '600' } }
    );
  }

  const subject = `New website chat message from ${name}`;
  const text = [
    'New message from the O-Max Staffing website chat',
    '',
    `Name: ${name}`,
    `Email: ${email}`,
    page ? `Page: ${page}` : '',
    '',
    'Message:',
    message
  ]
    .filter((line) => line !== '')
    .join('\n');

  const html = `
    <div style="font-family:Arial,Helvetica,sans-serif;color:#0a1931;line-height:1.5">
      <h2 style="margin:0 0 12px;color:#004c75">New website chat message</h2>
      <p style="margin:0 0 4px"><strong>Name:</strong> ${escapeHtml(name)}</p>
      <p style="margin:0 0 4px"><strong>Email:</strong> ${escapeHtml(email)}</p>
      ${page ? `<p style="margin:0 0 4px"><strong>Page:</strong> ${escapeHtml(page)}</p>` : ''}
      <hr style="border:none;border-top:1px solid #d2e3ec;margin:16px 0" />
      <p style="white-space:pre-wrap;margin:0">${escapeHtml(message)}</p>
    </div>`;

  const resendKey = process.env.RESEND_API_KEY;
  const smtpHost = process.env.SMTP_HOST;
  const smtpUser = process.env.SMTP_USER;
  const smtpPass = process.env.SMTP_PASS;

  try {
    if (resendKey) {
      const from =
        process.env.CHAT_FROM_EMAIL || 'O-Max Staffing Website <onboarding@resend.dev>';
      const res = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${resendKey}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          from,
          to: TO_LIST,
          reply_to: email,
          subject,
          html,
          text
        })
      });
      if (!res.ok) {
        console.error('Chat email provider error:', res.status);
        return noStoreJson({ error: 'Could not send the email right now.' }, 502);
      }
      return noStoreJson({ ok: true });
    }

    if (smtpHost && smtpUser && smtpPass) {
      const port = Number(process.env.SMTP_PORT || 465);
      const transporter = nodemailer.createTransport({
        host: smtpHost,
        port,
        secure: process.env.SMTP_SECURE ? process.env.SMTP_SECURE === 'true' : port === 465,
        auth: { user: smtpUser, pass: smtpPass }
      });
      await transporter.sendMail({
        from: process.env.CHAT_FROM_EMAIL || smtpUser,
        to: TO_LIST.join(', '),
        replyTo: `${name} <${email}>`,
        subject,
        text,
        html
      });
      return noStoreJson({ ok: true });
    }

    return noStoreJson({ error: 'not_configured' }, 503);
  } catch (err) {
    console.error('Chat email send failed:', (err as Error)?.name || 'unknown');
    return noStoreJson({ error: 'Could not send the email right now.' }, 502);
  }
}
