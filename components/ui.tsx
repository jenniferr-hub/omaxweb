import { ReactNode } from 'react';
import {
  ArrowRight,
  Asterisk,
  ChevronDown,
  Users,
  MapPin,
  Award,
  HeartHandshake,
  Sparkles
} from 'lucide-react';
import { site } from '@/lib/site';
import CountUp from '@/components/CountUp';

export const btn = {
  amber:
    'inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full bg-amber-400 px-7 py-3.5 text-[15px] font-extrabold text-ink shadow-[0_10px_24px_rgba(0,40,64,0.22)] transition duration-200 hover:-translate-y-0.5 hover:bg-amber-300',
  navy:
    'inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full bg-navy-950 px-7 py-3.5 text-[15px] font-extrabold text-white shadow-[0_10px_24px_rgba(0,76,117,0.22)] transition duration-200 hover:-translate-y-0.5 hover:bg-navy-800',
  outline:
    'inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full border-2 border-navy-950/15 bg-white px-7 py-3.5 text-[15px] font-extrabold text-navy-950 transition duration-200 hover:-translate-y-0.5 hover:border-navy-950/30 hover:bg-amber-50',
  outlineLight:
    'inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full border-2 border-white/35 bg-white/5 px-7 py-3.5 text-[15px] font-extrabold text-white transition duration-200 hover:-translate-y-0.5 hover:bg-white hover:text-navy-950',
  white:
    'inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full bg-white px-7 py-3.5 text-[15px] font-extrabold text-navy-950 shadow-[0_10px_24px_rgba(0,40,64,0.18)] transition duration-200 hover:-translate-y-0.5 hover:bg-amber-50',
  link: 'inline-flex items-center gap-1.5 text-[15px] font-extrabold text-brand-700 transition hover:text-coral-600'
};

export function Eyebrow({
  children,
  dark = false,
  className = ''
}: {
  children: ReactNode;
  dark?: boolean;
  className?: string;
}) {
  return (
    <span
      className={`inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-[11.5px] font-extrabold uppercase tracking-[0.16em] ${
        dark ? 'bg-white/10 text-amber-300' : 'bg-brand-50 text-brand-700'
      } ${className}`}
    >
      <span className={`h-1.5 w-1.5 rounded-full ${dark ? 'bg-amber-400' : 'bg-coral-500'}`} />
      {children}
    </span>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  sub,
  dark = false,
  align = 'left',
  className = ''
}: {
  eyebrow?: string;
  title: ReactNode;
  sub?: ReactNode;
  dark?: boolean;
  align?: 'left' | 'center';
  className?: string;
}) {
  const centered = align === 'center';
  return (
    <div className={`${centered ? 'mx-auto max-w-3xl text-center' : 'max-w-3xl'} ${className}`}>
      {eyebrow && <Eyebrow dark={dark}>{eyebrow}</Eyebrow>}
      <h2
        className={`font-display text-balance mt-4 text-[32px] font-extrabold leading-[1.08] tracking-tight sm:text-[42px] ${
          dark ? 'text-white' : 'text-navy-950'
        }`}
      >
        {title}
      </h2>
      {sub && (
        <p
          className={`mt-4 text-[16px] leading-relaxed sm:text-[17px] ${
            dark ? 'text-slate-100' : 'text-slate-600'
          } ${centered ? 'mx-auto max-w-2xl' : ''}`}
        >
          {sub}
        </p>
      )}
    </div>
  );
}

export function PageHero({
  eyebrow,
  title,
  sub,
  children,
  meta
}: {
  eyebrow: string;
  title: string;
  sub?: string;
  children?: ReactNode;
  meta?: ReactNode;
}) {
  return (
    <section className="hero-light relative overflow-hidden border-b border-brand-100 text-navy-950">
      <div className="container-x relative py-20 sm:py-28">
        <div className="mx-auto max-w-3xl text-center">
          <span className="animate-rise hero-kicker justify-center">{eyebrow}</span>
          <h1
            className="animate-rise font-display text-balance mt-5 text-[38px] font-extrabold leading-[1.04] tracking-tight sm:text-[52px] xl:text-[60px]"
            style={{ animationDelay: '120ms' }}
          >
            {title}
          </h1>
          {sub && (
            <p
              className="animate-rise mx-auto mt-5 max-w-2xl text-[17px] leading-relaxed text-slate-600"
              style={{ animationDelay: '240ms' }}
            >
              {sub}
            </p>
          )}
          {children && (
            <div
              className="animate-rise mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row sm:flex-wrap"
              style={{ animationDelay: '360ms' }}
            >
              {children}
            </div>
          )}
          {meta && (
            <div
              className="animate-rise mt-8 flex flex-wrap items-center justify-center gap-2.5 text-[13px] font-bold text-navy-950"
              style={{ animationDelay: '480ms' }}
            >
              {meta}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

const statLooks = [
  {
    icon: Users,
    card: 'bg-amber-400 sm:-rotate-2',
    iconWrap: 'bg-ink text-amber-300',
    sparkle: 'text-ink/50',
    num: 'text-ink'
  },
  {
    icon: MapPin,
    card: 'bg-white sm:rotate-1',
    iconWrap: 'bg-brand-50 text-brand-600',
    sparkle: 'text-amber-500',
    num: 'text-ink'
  },
  {
    icon: Award,
    card: 'bg-coral-500 sm:-rotate-1',
    iconWrap: 'bg-white text-coral-600',
    sparkle: 'text-white/80',
    num: 'text-ink'
  },
  {
    icon: HeartHandshake,
    card: 'bg-brand-100 sm:rotate-2',
    iconWrap: 'bg-navy-950 text-amber-300',
    sparkle: 'text-brand-600/70',
    num: 'text-ink'
  }
];

export function StatsBand({ note }: { note?: string }) {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-brand-700 via-navy-900 to-[#00263f] py-16 text-white sm:py-20">
      <div className="hero-grid pointer-events-none absolute inset-0 opacity-70" />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-brand-500/15 via-transparent to-navy-950/50" />

      <Asterisk className="pointer-events-none absolute right-[5%] top-8 hidden h-14 w-14 text-amber-400 animate-spin-slow md:block" />
      <Asterisk
        className="pointer-events-none absolute bottom-8 left-[4%] hidden h-10 w-10 text-coral-400/90 animate-spin-slow md:block"
        style={{ animationDirection: 'reverse', animationDuration: '22s' }}
      />

      <div className="container-x relative">
        <div className="grid grid-cols-1 gap-5 min-[480px]:grid-cols-2 sm:gap-6 lg:grid-cols-4">
          {site.stats.map((s, i) => {
            const look = statLooks[i % statLooks.length];
            const Icon = look.icon;
            return (
              <div
                key={s.label}
                className={`group flex flex-col rounded-[1.75rem] border-2 border-ink/10 p-6 shadow-[6px_6px_0_rgba(0,0,0,0.28)] transition duration-300 hover:-translate-y-2 hover:rotate-0 hover:shadow-[10px_10px_0_rgba(0,0,0,0.3)] sm:p-7 ${look.card}`}
              >
                <div className="flex items-center justify-between gap-3">
                  <span
                    className={`flex h-11 w-11 items-center justify-center rounded-2xl ${look.iconWrap}`}
                  >
                    <Icon size={21} strokeWidth={2.4} />
                  </span>
                  <Sparkles
                    size={18}
                    className={`transition-transform duration-300 group-hover:rotate-45 group-hover:scale-125 ${look.sparkle}`}
                  />
                </div>
                <div className="mt-5 text-center">
                  <div
                    className={`font-display text-[52px] font-black leading-none tracking-tight transition-transform duration-300 group-hover:scale-105 sm:text-[60px] ${look.num}`}
                  >
                    <CountUp value={s.value} />
                  </div>
                  <div className="mx-auto mt-2.5 max-w-[200px] text-[13.5px] font-bold leading-snug text-ink/80">
                    {s.label}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {note && (
          <div className="mt-10 text-center">
            <p className="inline-flex items-center gap-2.5 rounded-full border border-amber-400/30 bg-white/[0.07] px-5 py-2.5 text-[12px] font-extrabold uppercase tracking-[0.18em] text-amber-300 backdrop-blur-sm">
              <Sparkles size={15} className="text-amber-400" />
              {note}
              <Sparkles size={15} className="text-amber-400" />
            </p>
          </div>
        )}
      </div>
    </section>
  );
}

export function CtaBand({
  eyebrow = 'Your growth, our fuel',
  title,
  sub,
  primary = { label: 'Hire Talent', href: '/contact' },
  secondary = { label: 'Explore Careers', href: '/careers' }
}: {
  eyebrow?: string;
  title: string;
  sub?: string;
  primary?: { label: string; href: string; external?: boolean };
  secondary?: { label: string; href: string; external?: boolean };
}) {
  return (
    <section className="bg-white py-16 sm:py-20">
      <div className="container-x">
        <div className="relative overflow-hidden rounded-[2.5rem] bg-navy-950 px-6 py-16 text-center text-white sm:px-12 sm:py-20">
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-brand-500/25 via-transparent to-navy-900/70" />
          <Asterisk className="pointer-events-none absolute right-[8%] top-10 hidden h-14 w-14 text-amber-400 animate-spin-slow md:block" />
          <div className="relative mx-auto max-w-3xl">
            <Eyebrow dark>{eyebrow}</Eyebrow>
            <h2 className="font-display text-balance mt-5 text-[32px] font-extrabold leading-[1.06] tracking-tight sm:text-[44px]">
              {title}
            </h2>
            {sub && (
              <p className="mx-auto mt-4 max-w-2xl text-[16px] leading-relaxed text-slate-100 sm:text-[17px]">
                {sub}
              </p>
            )}
            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row sm:flex-wrap">
              <a
                href={primary.href}
                {...(primary.external ? { target: '_blank', rel: 'noreferrer' } : {})}
                className={btn.amber}
              >
                {primary.label} <ArrowRight size={17} />
              </a>
              <a
                href={secondary.href}
                {...(secondary.external ? { target: '_blank', rel: 'noreferrer' } : {})}
                className={btn.outlineLight}
              >
                {secondary.label} <ArrowRight size={17} />
              </a>
            </div>
            <p className="mt-6 inline-flex flex-wrap items-center justify-center gap-x-2 gap-y-1 rounded-full bg-white/10 px-5 py-2 text-[12.5px] font-semibold text-slate-100">
              Companies: {site.emailSales} <span className="text-amber-300">·</span> Applicants: {site.emailJobs}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export function FaqList({ items }: { items: { q: string; a: string }[] }) {
  return (
    <div className="space-y-3">
      {items.map((f) => (
        <details
          key={f.q}
          className="group rounded-2xl border-2 border-slate-200/80 bg-white p-5 transition open:border-navy-950/15 open:shadow-card sm:p-6"
        >
          <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-[15.5px] font-extrabold text-navy-950">
            {f.q}
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-brand-50 text-brand-700 transition group-open:rotate-180 group-open:bg-amber-400 group-open:text-ink">
              <ChevronDown size={16} strokeWidth={2.75} />
            </span>
          </summary>
          <p className="mt-3 max-w-2xl pr-6 text-[15px] leading-relaxed text-slate-600">{f.a}</p>
        </details>
      ))}
    </div>
  );
}
