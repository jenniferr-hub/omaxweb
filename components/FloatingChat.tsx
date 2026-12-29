'use client';

import { FormEvent, useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { CheckCircle2, Loader2, Mail, MessageCircle, Send, X } from 'lucide-react';
import { site } from '@/lib/site';

/* Chat messages go to these addresses (see app/api/chat/route.ts) */
const CHAT_EMAIL = 'apply@omaxstaffing.com';
const CHAT_CC = 'surennym@omaxstaffing.com';

const quickTopics = [
  {
    label: 'Hiring talent',
    text: 'Hi! I’d like to know more about hiring bilingual staff for my company.'
  },
  {
    label: 'Looking for a job',
    text: 'Hi! I’m interested in job opportunities at O-Max.'
  },
  {
    label: 'Pricing',
    text: 'Hi! Could you share pricing information for your staffing services?'
  }
];

const inputCls =
  'w-full rounded-xl border-2 border-slate-200 bg-white px-3 py-2.5 text-[13.5px] font-medium text-navy-950 outline-none transition placeholder:text-slate-400 focus:border-brand-500 focus:ring-4 focus:ring-brand-100';

function buildMailto(name: string, email: string, message: string, page: string) {
  const subject = `Website question from ${name}`;
  const body = [
    `Name: ${name}`,
    `Email: ${email}`,
    '',
    message,
    '',
    page ? `Sent from: ${page}` : ''
  ].join('\n');
  return `mailto:${CHAT_EMAIL}?cc=${CHAT_CC}&subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

export default function FloatingChat() {
  const [open, setOpen] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [honeypot, setHoneypot] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');
  const [delivery, setDelivery] = useState<'api' | 'mailto' | null>(null);
  const [mailtoUrl, setMailtoUrl] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  const nameRef = useRef<HTMLInputElement>(null);
  const messageRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKey);
    const t = window.setTimeout(() => {
      if (!name) nameRef.current?.focus();
      else messageRef.current?.focus();
    }, 120);
    return () => {
      window.removeEventListener('keydown', onKey);
      window.clearTimeout(t);
    };
  }, [open]); // eslint-disable-line react-hooks/exhaustive-deps

  const clearError = (field: string) => {
    setErrors((prev) => {
      if (!prev[field]) return prev;
      const next = { ...prev };
      delete next[field];
      return next;
    });
  };

  const pickTopic = (text: string) => {
    setMessage(text);
    clearError('message');
    messageRef.current?.focus();
  };

  const resetForm = () => {
    setMessage('');
    setErrors({});
    setErrorMsg('');
    setDelivery(null);
    setMailtoUrl('');
    setStatus('idle');
  };

  const fallbackToEmail = () => {
    const url = buildMailto(
      name.trim(),
      email.trim(),
      message.trim(),
      typeof window !== 'undefined' ? window.location.href : ''
    );
    setMailtoUrl(url);
    setDelivery('mailto');
    setStatus('sent');
    window.location.href = url;
  };

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setErrorMsg('');

    const next: Record<string, string> = {};
    if (name.trim().length < 2) next.name = 'Please enter your name';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim()))
      next.email = 'Please enter a valid email';
    if (message.trim().length < 2) next.message = 'Please type your question';
    setErrors(next);
    if (Object.keys(next).length) return;

    setStatus('sending');
    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          message: message.trim(),
          website: honeypot,
          page: typeof window !== 'undefined' ? window.location.href : ''
        })
      });
      let data: { ok?: boolean; error?: string } | null = null;
      try {
        data = await res.json();
      } catch {
        /* ignore */
      }

      if (res.ok && data?.ok) {
        setDelivery('api');
        setStatus('sent');
        return;
      }

      if (res.status >= 500 || res.status === 404 || res.status === 405) {
        // No email service configured on the server yet: open the visitor's
        // email app with the message pre-addressed to both inboxes.
        fallbackToEmail();
        return;
      }

      setStatus('error');
      setErrorMsg(data?.error || 'Could not send your message. Please try again.');
    } catch {
      fallbackToEmail();
    }
  };

  return (
    <>
      {/* Chat panel */}
      {open && (
        <div
          role="dialog"
          aria-label="Chat with O-Max Staffing"
          className="animate-chat-in fixed bottom-[8.5rem] right-4 z-[70] flex max-h-[min(640px,calc(100vh-10rem))] w-[calc(100vw-2rem)] max-w-[380px] flex-col overflow-hidden rounded-[1.75rem] border border-navy-950/10 bg-white shadow-[0_24px_70px_rgba(0,40,64,0.35)] sm:bottom-[9.25rem] sm:right-6"
        >
          {/* Header */}
          <div className="flex shrink-0 items-center justify-between gap-3 bg-navy-950 px-5 py-3.5 text-white">
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white p-1.5">
                <Image
                  src="/images/logo-mark.png"
                  alt=""
                  width={64}
                  height={64}
                  className="h-full w-full object-contain"
                />
              </span>
              <div>
                <div className="font-display text-[15.5px] font-extrabold leading-tight">
                  Ask O-Max
                </div>
                <div className="mt-0.5 flex items-center gap-1.5 text-[11.5px] font-semibold text-slate-300">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                  We reply by email or WhatsApp
                </div>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close chat"
              className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-slate-300 transition hover:bg-white/10 hover:text-white"
            >
              <X size={18} />
            </button>
          </div>

          {/* Body */}
          <div className="overflow-y-auto bg-[#FFF9F0] p-3.5">
            {status === 'sent' ? (
              delivery === 'mailto' ? (
                <div className="flex flex-col items-center px-1 py-5 text-center">
                  <span className="flex h-14 w-14 items-center justify-center rounded-full bg-amber-100 text-amber-600">
                    <Mail size={28} />
                  </span>
                  <p className="font-display mt-3 text-[20px] font-extrabold text-navy-950">
                    One last step!
                  </p>
                  <p className="mt-1.5 text-[13.5px] leading-relaxed text-slate-600">
                    We opened your email app with your message ready to send to{' '}
                    <span className="font-bold text-navy-950">{CHAT_EMAIL}</span> (CC{' '}
                    <span className="font-bold text-navy-950">{CHAT_CC}</span>). Just press Send.
                  </p>
                  <p className="mt-2 text-[12.5px] text-slate-500">
                    If nothing opened, tap the button below.
                  </p>
                  <div className="mt-4 flex flex-col items-center gap-2.5">
                    <a
                      href={mailtoUrl}
                      className="inline-flex items-center gap-2 rounded-full bg-navy-950 px-5 py-2.5 text-[13px] font-extrabold text-white transition hover:bg-navy-800"
                    >
                      <Mail size={15} /> Open email app
                    </a>
                    <a
                      href={site.whatsappDR}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-full bg-[#25D366] px-4 py-2 text-[12.5px] font-extrabold text-white transition hover:bg-[#1fb757]"
                    >
                      <MessageCircle size={14} /> Or chat on WhatsApp
                    </a>
                  </div>
                  <button
                    type="button"
                    onClick={resetForm}
                    className="mt-4 text-[13px] font-bold text-brand-600 underline underline-offset-4 transition hover:text-brand-700"
                  >
                    Write another message
                  </button>
                </div>
              ) : (
                <div className="flex flex-col items-center px-2 py-6 text-center">
                  <span className="flex h-14 w-14 items-center justify-center rounded-full bg-emerald-100 text-emerald-600">
                    <CheckCircle2 size={30} />
                  </span>
                  <p className="font-display mt-3 text-[20px] font-extrabold text-navy-950">
                    Message sent!
                  </p>
                  <p className="mt-1.5 text-[13.5px] leading-relaxed text-slate-600">
                    Thanks{name.trim() ? `, ${name.trim().split(' ')[0]}` : ''}! Our team will get
                    back to you at{' '}
                    <span className="font-bold text-navy-950">{email.trim()}</span>.
                  </p>
                  <a
                    href={site.whatsappDR}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-4 inline-flex items-center gap-1.5 rounded-full bg-[#25D366] px-4 py-2.5 text-[13px] font-extrabold text-white transition hover:bg-[#1fb757]"
                  >
                    <MessageCircle size={15} /> Need a faster reply? WhatsApp us
                  </a>
                  <button
                    type="button"
                    onClick={resetForm}
                    className="mt-4 text-[13px] font-bold text-brand-600 underline underline-offset-4 transition hover:text-brand-700"
                  >
                    Send another message
                  </button>
                </div>
              )
            ) : (
              <>
                <div className="rounded-2xl rounded-tl-md border border-navy-950/10 bg-white p-3 text-[13px] leading-relaxed text-slate-700 shadow-sm">
                  👋 Hi there! Have a question about hiring, careers or O-Max? Ask us anything
                  and we’ll get back to you by email.
                </div>

                <div className="mt-2.5 flex flex-wrap gap-2">
                  {quickTopics.map((t) => (
                    <button
                      key={t.label}
                      type="button"
                      onClick={() => pickTopic(t.text)}
                      className="rounded-full border border-navy-950/10 bg-white px-3 py-1.5 text-[12px] font-bold text-navy-950 shadow-sm transition hover:border-amber-400 hover:bg-amber-50"
                    >
                      {t.label}
                    </button>
                  ))}
                </div>

                <form onSubmit={onSubmit} noValidate className="mt-3 grid gap-2.5">
                  {/* Honeypot */}
                  <input
                    type="text"
                    name="website"
                    value={honeypot}
                    onChange={(e) => setHoneypot(e.target.value)}
                    style={{ display: 'none' }}
                    tabIndex={-1}
                    autoComplete="off"
                    aria-hidden="true"
                  />

                  <div className="grid grid-cols-2 gap-2.5">
                    <label className="block">
                      <span className="mb-1 block text-[12px] font-bold text-navy-950">Name</span>
                      <input
                        ref={nameRef}
                        type="text"
                        name="name"
                        autoComplete="name"
                        placeholder="Your name"
                        value={name}
                        onChange={(e) => {
                          setName(e.target.value);
                          clearError('name');
                        }}
                        aria-invalid={!!errors.name}
                        className={`${inputCls} ${errors.name ? 'border-red-300' : ''}`}
                      />
                    </label>
                    <label className="block">
                      <span className="mb-1 block text-[12px] font-bold text-navy-950">Email</span>
                      <input
                        type="email"
                        name="email"
                        autoComplete="email"
                        placeholder="you@email.com"
                        value={email}
                        onChange={(e) => {
                          setEmail(e.target.value);
                          clearError('email');
                        }}
                        aria-invalid={!!errors.email}
                        className={`${inputCls} ${errors.email ? 'border-red-300' : ''}`}
                      />
                    </label>
                  </div>
                  {(errors.name || errors.email) && (
                    <p className="-mt-1 text-[12px] font-semibold text-red-600">
                      {errors.name || errors.email}
                    </p>
                  )}

                  <label className="block">
                    <span className="mb-1 block text-[12px] font-bold text-navy-950">
                      Your question
                    </span>
                    <textarea
                      ref={messageRef}
                      name="message"
                      rows={3}
                      placeholder="Type anything you’d like to ask…"
                      value={message}
                      onChange={(e) => {
                        setMessage(e.target.value);
                        clearError('message');
                      }}
                      aria-invalid={!!errors.message}
                      className={`${inputCls} resize-none ${errors.message ? 'border-red-300' : ''}`}
                    />
                  </label>
                  {errors.message && (
                    <p className="-mt-1 text-[12px] font-semibold text-red-600">
                      {errors.message}
                    </p>
                  )}

                  {status === 'error' && errorMsg && (
                    <p
                      role="alert"
                      className="rounded-xl border border-red-200 bg-red-50 px-3 py-2.5 text-[12.5px] font-semibold leading-snug text-red-700"
                    >
                      {errorMsg}
                    </p>
                  )}

                  <button
                    type="submit"
                    disabled={status === 'sending'}
                    className="flex h-11 w-full items-center justify-center gap-2 rounded-full bg-navy-950 px-5 text-[14px] font-extrabold text-white shadow-[0_8px_20px_rgba(0,76,117,0.22)] transition hover:bg-navy-800 disabled:cursor-not-allowed disabled:opacity-70"
                  >
                    {status === 'sending' ? (
                      <>
                        <Loader2 size={16} className="animate-spin" /> Sending…
                      </>
                    ) : (
                      <>
                        <Send size={15} /> Send message
                      </>
                    )}
                  </button>

                  <a
                    href={site.whatsappDR}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center justify-center gap-1.5 text-[12.5px] font-bold text-emerald-700 transition hover:text-emerald-800"
                  >
                    <MessageCircle size={14} /> Or chat with us on WhatsApp
                  </a>
                </form>
              </>
            )}
          </div>
        </div>
      )}

      {/* Floating buttons */}
      <div className="fixed bottom-4 right-4 z-[70] flex flex-col items-end gap-2.5 sm:bottom-6 sm:right-6">
        <button
          type="button"
          onClick={() => setOpen((o) => !o)}
          aria-expanded={open}
          aria-label={open ? 'Close chat' : 'Chat with us'}
          className="inline-flex h-12 items-center gap-2 rounded-full bg-amber-400 px-4 text-[14px] font-extrabold text-ink shadow-[0_12px_30px_rgba(0,40,64,0.28)] transition duration-200 hover:-translate-y-0.5 hover:bg-amber-300"
        >
          {open ? <X size={20} /> : <MessageCircle size={20} />}
          <span className="hidden sm:inline">{open ? 'Close' : 'Chat with us'}</span>
        </button>
        <a
          href={site.whatsappDR}
          target="_blank"
          rel="noreferrer"
          aria-label="Chat on WhatsApp"
          className="inline-flex h-12 items-center gap-2 rounded-full bg-[#25D366] px-4 text-[14px] font-extrabold text-white shadow-[0_12px_30px_rgba(0,40,64,0.22)] transition duration-200 hover:-translate-y-0.5 hover:bg-[#1fb757]"
        >
          <MessageCircle size={20} />
          <span className="hidden sm:inline">WhatsApp</span>
        </a>
      </div>
    </>
  );
}
