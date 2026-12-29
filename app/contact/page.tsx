'use client';

import { useState } from 'react';
import Link from 'next/link';
import {
  Asterisk,
  MapPin,
  Phone,
  Mail,
  Send,
  CheckCircle2,
  Building2,
  GraduationCap,
  Lock,
  ArrowUpRight,
  MessageCircle
} from 'lucide-react';
import { PageHero, Eyebrow } from '@/components/ui';
import ApplicationForm from '@/components/ApplicationForm';
import { site } from '@/lib/site';

const inputClass =
  'w-full rounded-xl border-2 border-slate-200 bg-white px-4 py-3 text-[14.5px] font-medium text-navy-950 outline-none transition placeholder:text-slate-400 focus:border-brand-500 focus:ring-4 focus:ring-brand-100';
const labelClass = 'grid gap-1.5 text-[13.5px] font-bold text-navy-950';

type Mode = 'company' | 'applicant';

export default function ContactPage() {
  const [mode, setMode] = useState<Mode>('company');
  const [sent, setSent] = useState(false);

  const switchMode = (next: Mode) => {
    setMode(next);
    setSent(false);
  };

  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Let’s talk — whether you’re hiring or looking for your next role."
        sub="Tell us what you need. A member of our team will get back to you within one business day."
        meta={
          <>
            <span className="rounded-full bg-white shadow-soft px-3.5 py-1.5">Companies: {site.emailSales}</span>
            <span className="rounded-full bg-white shadow-soft px-3.5 py-1.5">Applicants: {site.emailJobs}</span>
          </>
        }
      />

      <section className="section-y bg-brand-50">
        <div className="container-x grid items-start gap-6 lg:grid-cols-[1fr_380px]">
          {/* Form card */}
          <div className="rounded-[2rem] border-2 border-white bg-white p-7 shadow-card sm:p-10">
            {/* Mode tabs */}
            <div className="grid grid-cols-2 gap-1.5 rounded-full bg-brand-50 p-1.5">
              <button
                type="button"
                onClick={() => switchMode('company')}
                className={`flex items-center justify-center gap-2 rounded-full px-3 py-3 text-[14px] font-extrabold transition ${
                  mode === 'company'
                    ? 'bg-amber-400 text-ink shadow-sm'
                    : 'text-navy-950/70 hover:text-navy-950'
                }`}
                aria-pressed={mode === 'company'}
              >
                <Building2 size={16} />
                For Companies
              </button>
              <button
                type="button"
                onClick={() => switchMode('applicant')}
                className={`flex items-center justify-center gap-2 rounded-full px-3 py-3 text-[14px] font-extrabold transition ${
                  mode === 'applicant'
                    ? 'bg-coral-500 text-ink shadow-sm'
                    : 'text-navy-950/70 hover:text-navy-950'
                }`}
                aria-pressed={mode === 'applicant'}
              >
                <GraduationCap size={16} />
                For Applicants
              </button>
            </div>

            <div className="mt-7">
              <h2 className="font-display text-2xl font-extrabold text-navy-950">
                {mode === 'company' ? 'Request a quote' : 'Join Our Team'}
              </h2>
              <p className="mt-1.5 text-[14.5px] leading-relaxed text-slate-600">
                {mode === 'company'
                  ? 'Tell us what roles you need. A U.S.-based manager will reply with next steps — no pressure, no spam.'
                  : 'Complete the form below to apply. All fields are required.'}
              </p>
            </div>

            {mode === 'applicant' ? (
              <div className="mt-6">
                <ApplicationForm />
              </div>
            ) : sent ? (
              <div className="py-10 text-center">
                <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-amber-400 text-ink">
                  <CheckCircle2 size={32} />
                </span>
                <h3 className="font-display mt-4 text-2xl font-extrabold text-navy-950">
                  {mode === 'company' ? 'Message received!' : 'Application received!'}
                </h3>
                <p className="mx-auto mt-2 max-w-md text-[15px] leading-relaxed text-slate-600">
                  {mode === 'company' ? (
                    <>
                      Thanks — our team will reach out within one business day. For urgent needs,
                      WhatsApp us at {site.phoneDR}.
                    </>
                  ) : (
                    <>
                      Thanks for reaching out! Our recruiting team will contact you if there’s a
                      match. You can also send your CV to{' '}
                      <a href={`mailto:${site.emailJobs}`} className="font-semibold text-brand-700 underline">
                        {site.emailJobs}
                      </a>
                      .
                    </>
                  )}
                </p>
                <button
                  type="button"
                  onClick={() => setSent(false)}
                  className="mt-6 rounded-full border-2 border-navy-950/15 px-6 py-2.5 text-[14px] font-extrabold text-navy-950 transition hover:border-navy-950/40 hover:bg-amber-50"
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form
                key={mode}
                onSubmit={(e) => {
                  e.preventDefault();
                  setSent(true);
                }}
                className="mt-6 grid gap-4"
              >
                {mode === 'company' ? (
                  <>
                    <div className="grid gap-4 sm:grid-cols-2">
                      <label className={labelClass}>
                        First name *
                        <input required placeholder="Jane" className={inputClass} />
                      </label>
                      <label className={labelClass}>
                        Last name *
                        <input required placeholder="Smith" className={inputClass} />
                      </label>
                    </div>
                    <div className="grid gap-4 sm:grid-cols-2">
                      <label className={labelClass}>
                        Work email *
                        <input required type="email" placeholder="you@company.com" className={inputClass} />
                      </label>
                      <label className={labelClass}>
                        Company
                        <input placeholder="Company LLC" className={inputClass} />
                      </label>
                    </div>
                    <label className={labelClass}>
                      What roles do you need? *
                      <select required defaultValue="" className={inputClass}>
                        <option value="" disabled>
                          Select…
                        </option>
                        <option>Customer support</option>
                        <option>Back-office / Admin</option>
                        <option>Accounting &amp; Finance</option>
                        <option>Sales / Lead generation</option>
                        <option>HR &amp; Recruiting support</option>
                        <option>IT &amp; Admin support</option>
                        <option>Multiple departments</option>
                        <option>Not sure yet — advise me</option>
                      </select>
                    </label>
                    <label className={labelClass}>
                      Message *
                      <textarea
                        required
                        rows={5}
                        placeholder="How many people, what tasks, and what hours (ET)?"
                        className={inputClass}
                      />
                    </label>
                    <button className="mt-1 flex items-center justify-center gap-2 rounded-full bg-navy-950 px-7 py-3.5 text-[15px] font-extrabold text-white shadow-[0_10px_24px_rgba(0,76,117,0.22)] transition hover:-translate-y-0.5 hover:bg-navy-800">
                      <Send size={16} /> Request Quote
                    </button>
                    <p className="text-center text-[13px] text-slate-500">
                      Prefer email?{' '}
                      <a href={`mailto:${site.emailSales}`} className="font-semibold text-brand-700 underline">
                        {site.emailSales}
                      </a>
                    </p>
                  </>
                ) : (
                  <>
                    <div className="grid gap-4 sm:grid-cols-2">
                      <label className={labelClass}>
                        Full name *
                        <input required placeholder="Your full name" className={inputClass} />
                      </label>
                      <label className={labelClass}>
                        Email *
                        <input required type="email" placeholder="you@email.com" className={inputClass} />
                      </label>
                    </div>
                    <div className="grid gap-4 sm:grid-cols-2">
                      <label className={labelClass}>
                        Phone / WhatsApp *
                        <input required type="tel" placeholder="+1 (809) 000-0000" className={inputClass} />
                      </label>
                      <label className={labelClass}>
                        Country *
                        <select required defaultValue="" className={inputClass}>
                          <option value="" disabled>
                            Select…
                          </option>
                          <option>Dominican Republic</option>
                          <option>Colombia</option>
                          <option>Other</option>
                        </select>
                      </label>
                    </div>
                    <label className={labelClass}>
                      Area of interest *
                      <select required defaultValue="" className={inputClass}>
                        <option value="" disabled>
                          Select…
                        </option>
                        <option>Customer Support</option>
                        <option>Back Office &amp; Admin</option>
                        <option>Accounting &amp; Finance</option>
                        <option>Sales &amp; Lead Generation</option>
                        <option>HR &amp; Recruiting Support</option>
                        <option>IT &amp; Admin Support</option>
                        <option>Other — I’m open to roles</option>
                      </select>
                    </label>
                    <label className={labelClass}>
                      Message *
                      <textarea
                        required
                        rows={5}
                        placeholder="Tell us about your experience, English level, and the role you’re looking for."
                        className={inputClass}
                      />
                    </label>
                    <button className="mt-1 flex items-center justify-center gap-2 rounded-full bg-navy-950 px-7 py-3.5 text-[15px] font-extrabold text-white shadow-[0_10px_24px_rgba(0,76,117,0.22)] transition hover:-translate-y-0.5 hover:bg-navy-800">
                      <Send size={16} /> Submit Application
                    </button>
                    <p className="text-center text-[13px] text-slate-500">
                      Prefer email?{' '}
                      <a href={`mailto:${site.emailJobs}`} className="font-semibold text-brand-700 underline">
                        {site.emailJobs}
                      </a>
                    </p>
                  </>
                )}
              </form>
            )}
          </div>

          {/* Sidebar */}
          <aside className="space-y-4">
            {/* Companies */}
            <div className="relative overflow-hidden rounded-[2rem] bg-navy-950 p-7 text-white">
              <Asterisk className="pointer-events-none absolute right-4 top-4 h-12 w-12 text-amber-400/70 animate-spin-slow" />
              <div className="relative">
                <Eyebrow dark>For Companies</Eyebrow>
                <h3 className="font-display mt-3 text-lg font-extrabold">Talk to our team</h3>
                <ul className="mt-4 space-y-3 text-[14px] text-slate-100">
                  <li className="flex gap-2.5">
                    <Phone size={16} className="mt-0.5 shrink-0 text-amber-400" />
                    <a href={site.phoneDRHref} className="transition hover:text-amber-300">
                      {site.phoneDR} <span className="text-slate-300">· DR (WhatsApp)</span>
                    </a>
                  </li>
                  <li className="flex gap-2.5">
                    <Phone size={16} className="mt-0.5 shrink-0 text-amber-400" />
                    <a href={site.phoneCOHref} className="transition hover:text-amber-300">
                      {site.phoneCO} <span className="text-slate-300">· CO</span>
                    </a>
                  </li>
                  <li className="flex gap-2.5">
                    <Mail size={16} className="mt-0.5 shrink-0 text-amber-400" />
                    <a href={`mailto:${site.emailSales}`} className="transition hover:text-amber-300">
                      {site.emailSales}
                    </a>
                  </li>
                </ul>
                <a
                  href={site.whatsappDR}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-5 flex items-center justify-center gap-2 rounded-full bg-amber-400 px-5 py-3 text-[14px] font-extrabold text-ink transition hover:-translate-y-0.5 hover:bg-amber-300"
                >
                  <MessageCircle size={16} /> Chat on WhatsApp
                </a>
                <a
                  href={site.clientLogin}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-4 flex items-center justify-center gap-2 text-[13.5px] font-semibold text-slate-100 transition hover:text-amber-300"
                >
                  <Lock size={14} className="text-amber-400" /> Client Login <ArrowUpRight size={14} />
                </a>
              </div>
            </div>

            {/* Applicants */}
            <div className="rounded-[2rem] border-2 border-coral-500/15 bg-coral-50 p-7">
              <Eyebrow>For Applicants</Eyebrow>
              <h3 className="font-display mt-3 text-lg font-extrabold text-navy-950">
                Start your career with us
              </h3>
              <ul className="mt-4 space-y-3 text-[14px] text-slate-700">
                <li className="flex gap-2.5">
                  <Mail size={16} className="mt-0.5 shrink-0 text-coral-600" />
                  <a href={`mailto:${site.emailJobs}`} className="font-bold text-navy-950 transition hover:text-coral-600">
                    {site.emailJobs}
                  </a>
                </li>
                <li className="flex gap-2.5">
                  <ArrowUpRight size={16} className="mt-0.5 shrink-0 text-coral-600" />
                  <a
                    href={site.openPositions}
                    target="_blank"
                    rel="noreferrer"
                    className="font-bold text-navy-950 transition hover:text-coral-600"
                  >
                    See Open Positions
                  </a>
                </li>
                <li className="flex gap-2.5">
                  <MessageCircle size={16} className="mt-0.5 shrink-0 text-coral-600" />
                  <a
                    href={site.whatsappDR}
                    target="_blank"
                    rel="noreferrer"
                    className="font-bold text-navy-950 transition hover:text-coral-600"
                  >
                    Join us on WhatsApp — Dominican Republic
                  </a>
                </li>
                <li className="flex gap-2.5">
                  <MessageCircle size={16} className="mt-0.5 shrink-0 text-coral-600" />
                  <a
                    href={site.whatsappCO}
                    target="_blank"
                    rel="noreferrer"
                    className="font-bold text-navy-950 transition hover:text-coral-600"
                  >
                    Join us on WhatsApp — Colombia
                  </a>
                </li>
              </ul>
              <Link
                href="/careers"
                className="mt-5 flex items-center justify-center gap-2 rounded-full bg-navy-950 px-5 py-3 text-[14px] font-extrabold text-white transition hover:-translate-y-0.5 hover:bg-navy-800"
              >
                Explore Careers
              </Link>
            </div>

            {/* Offices */}
            <div className="rounded-[2rem] border-2 border-white bg-white p-7 shadow-soft">
              <h3 className="font-display text-[16px] font-extrabold text-navy-950">Our offices</h3>
              <ul className="mt-4 space-y-4">
                {site.offices.map((o, i) => (
                  <li key={o.city} className="flex gap-3">
                    <span
                      className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full ${
                        ['bg-amber-400 text-ink', 'bg-coral-500 text-ink', 'bg-mist-300 text-ink'][i]
                      }`}
                    >
                      <MapPin size={15} />
                    </span>
                    <div>
                      <div className="text-[14px] font-bold text-navy-950">
                        {o.city}, {o.country}
                      </div>
                      {o.lines.map((line) => (
                        <div key={line} className="mt-0.5 text-[13px] leading-snug text-slate-600">
                          {line}
                        </div>
                      ))}
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
