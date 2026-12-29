import { NextResponse } from 'next/server';
import nodemailer from 'nodemailer';

export const runtime = 'nodejs';

const TO_LIST = ['apply@omaxstaffing.com', 'surennym@omaxstaffing.com'];

function escapeHtml(value: string) {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function cleanLine(value: unknown) {
  return String(value ?? '')
    .replace(/[\r\n]+/g, ' ')
    .trim();
}

export async function POST(req: Request) {
  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: 'Invalid request.' }, { status: 400 });
  }

  // Honeypot field: silently accept bots without sending anything
  if (body.website) return NextResponse.json({ ok: true });

  const name = cleanLine(body.name).slice(0, 120);
  const email = cleanLine(body.email).slice(0, 160);
  const message = String(body.message ?? '').trim().slice(0, 5000);
  const page = cleanLine(body.page).slice(0, 500);

  if (name.length < 2) {
    return NextResponse.json({ error: 'Please enter your name.' }, { status: 400 });
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return NextResponse.json({ error: 'Please enter a valid email.' }, { status: 400 });
  }
  if (message.length < 2) {
    return NextResponse.json({ error: 'Please type your question.' }, { status: 400 });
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
      const data = (await res.json().catch(() => null)) as
        | { id?: string; message?: string }
        | null;
      if (!res.ok) {
        return NextResponse.json(
          { error: data?.message || 'Could not send the email right now.' },
          { status: 502 }
        );
      }
      return NextResponse.json({ ok: true });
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
      return NextResponse.json({ ok: true });
    }

    return NextResponse.json({ error: 'not_configured' }, { status: 503 });
  } catch (err) {
    console.error('Chat email error:', err);
    return NextResponse.json(
      { error: 'Could not send the email right now.' },
      { status: 502 }
    );
  }
}
