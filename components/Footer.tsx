import Image from 'next/image';
import Link from 'next/link';
import {
  ArrowUp,
  ArrowUpRight,
  Lock,
  Instagram,
  Linkedin,
  Facebook,
  MessageCircle
} from 'lucide-react';
import { site } from '@/lib/site';

const socialIcons = {
  Instagram,
  LinkedIn: Linkedin,
  Facebook,
  WhatsApp: MessageCircle
} as const;

const exploreLinks = [
  { href: '/', label: 'Home' },
  { href: '/about', label: 'About us' },
  { href: '/services', label: 'Services' },
  { href: '/careers', label: 'Careers' },
  { href: '/contact', label: 'Contact' }
];

const legalLinks = [
  { href: '/privacy-policy', label: 'Privacy Policy' },
  { href: '/terms-and-conditions', label: 'Terms & Conditions' },
  { href: '/accessibility-statement', label: 'Accessibility Statement' }
];

function Kicker({ children }: { children: React.ReactNode }) {
  return (
    <h4 className="flex items-center gap-2.5 text-[11.5px] font-extrabold uppercase tracking-[0.2em] text-amber-600">
      <span className="h-[3px] w-6 rounded-full bg-amber-400" />
      {children}
    </h4>
  );
}

export default function Footer() {
  return (
    <footer className="footer-paper relative overflow-hidden rounded-t-[2.5rem] text-navy-950 sm:rounded-t-[3.5rem]">
      <div className="container-x relative pb-6 pt-12 sm:pt-16">
        {/* Brand statement */}
        <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
          <p className="font-display max-w-[280px] text-[22px] font-extrabold leading-[1.1] tracking-tight text-navy-950 sm:text-[26px]">
            Staff your office the <span className="marker-gold">smart way.</span>
          </p>
          <div className="flex items-center gap-2">
            <span className="mr-1 text-[10.5px] font-extrabold uppercase tracking-[0.18em] text-slate-500">
              Follow us
            </span>
            {site.socials.map((s) => {
              const Icon = socialIcons[s.name as keyof typeof socialIcons];
              return (
                <a
                  key={s.name}
                  href={s.href}
                  target="_blank"
                  rel="noreferrer"
                  className="flex h-9 w-9 items-center justify-center rounded-xl border border-navy-950/10 bg-white text-navy-950 transition duration-200 hover:-translate-y-0.5 hover:border-navy-950 hover:bg-navy-950 hover:text-amber-300"
                  aria-label={s.name}
                >
                  <Icon size={16} />
                </a>
              );
            })}
          </div>
        </div>

        <div className="mt-8 border-t-2 border-dashed border-navy-950/15" />

        {/* Directory */}
        <div className="mt-10 grid gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Big numbered index */}
          <div className="lg:col-span-7">
            <Kicker>Explore</Kicker>
            <nav aria-label="Footer navigation" className="mt-5">
              {exploreLinks.map((l, i) => (
                <Link
                  key={l.href}
                  href={l.href}
                  className="group flex items-center gap-5 border-b border-navy-950/10 py-3.5 sm:py-4"
                >
                  <span className="font-display w-7 shrink-0 text-[12px] font-extrabold tracking-widest text-amber-500">
                    0{i + 1}
                  </span>
                  <span className="font-display text-[28px] font-extrabold leading-none tracking-tight text-navy-950 transition duration-200 group-hover:translate-x-2 group-hover:text-brand-600 sm:text-[36px]">
                    {l.label}
                  </span>
                  <ArrowUpRight
                    size={24}
                    className="ml-auto -translate-x-2 text-brand-600 opacity-0 transition duration-200 group-hover:translate-x-0 group-hover:opacity-100"
                  />
                </Link>
              ))}
            </nav>
          </div>

          {/* For talent + contact */}
          <div className="space-y-8 lg:col-span-5">
            {/* Talent "ticket" */}
            <div className="rounded-[1.75rem] border-2 border-amber-300 bg-amber-50/80 p-6 sm:p-7">
              <div className="flex items-center justify-between gap-3">
                <Kicker>For Talent</Kicker>
                <span className="rounded-full bg-amber-400 px-3 py-1 text-[10px] font-extrabold uppercase tracking-[0.14em] text-navy-950">
                  We&apos;re hiring
                </span>
              </div>
              <p className="font-display mt-3 text-[22px] font-extrabold leading-[1.1] tracking-tight text-navy-950 sm:text-[25px]">
                Your next chapter starts here.
              </p>
              <ul className="mt-4 space-y-2.5 text-[14.5px] font-bold text-navy-950">
                <li>
                  <a
                    href={site.openPositions}
                    target="_blank"
                    rel="noreferrer"
                    className="group inline-flex items-center gap-1.5 underline decoration-amber-400 decoration-2 underline-offset-4 transition hover:text-brand-600"
                  >
                    See Open Positions
                    <ArrowUpRight
                      size={15}
                      className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    />
                  </a>
                </li>
                <li>
                  <a
                    href={site.whatsappDR}
                    target="_blank"
                    rel="noreferrer"
                    className="transition hover:text-brand-600"
                  >
                    Join us — Dominican Republic
                  </a>
                </li>
                <li>
                  <a
                    href={site.whatsappCO}
                    target="_blank"
                    rel="noreferrer"
                    className="transition hover:text-brand-600"
                  >
                    Join us — Colombia
                  </a>
                </li>
                <li>
                  <a
                    href={`mailto:${site.emailJobs}`}
                    className="break-all transition hover:text-brand-600"
                  >
                    {site.emailJobs}
                  </a>
                </li>
              </ul>
              <div className="mt-5 border-t-2 border-dashed border-amber-300 pt-4">
                <a
                  href={site.clientLogin}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 text-[13.5px] font-extrabold text-navy-950 transition hover:text-brand-600"
                >
                  <Lock size={14} className="text-amber-600" /> Client Login
                </a>
              </div>
            </div>

            {/* Contact */}
            <div>
              <Kicker>Talk to us</Kicker>
              <div className="mt-4">
                <div className="text-[10.5px] font-extrabold uppercase tracking-[0.16em] text-slate-500">
                  For companies
                </div>
                <a
                  href={`mailto:${site.emailSales}`}
                  className="font-display mt-1 block break-all text-[21px] font-extrabold tracking-tight text-navy-950 underline decoration-brand-500/40 decoration-2 underline-offset-[6px] transition hover:text-brand-600 sm:text-[24px]"
                >
                  {site.emailSales}
                </a>
              </div>
              <div className="mt-5 grid grid-cols-2 gap-4">
                <div>
                  <div className="text-[10.5px] font-extrabold uppercase tracking-[0.16em] text-slate-500">
                    DR · WhatsApp
                  </div>
                  <a
                    href={site.phoneDRHref}
                    className="font-display mt-1 block text-[16.5px] font-extrabold tracking-tight text-navy-950 transition hover:text-brand-600 sm:text-[18px]"
                  >
                    {site.phoneDR}
                  </a>
                </div>
                <div>
                  <div className="text-[10.5px] font-extrabold uppercase tracking-[0.16em] text-slate-500">
                    CO · WhatsApp
                  </div>
                  <a
                    href={site.phoneCOHref}
                    className="font-display mt-1 block text-[16.5px] font-extrabold tracking-tight text-navy-950 transition hover:text-brand-600 sm:text-[18px]"
                  >
                    {site.phoneCO}
                  </a>
                </div>
              </div>

              <div className="mt-6 flex items-center gap-4">
                <div className="-rotate-2 rounded-xl border border-navy-950/10 bg-white p-2 shadow-soft transition duration-300 hover:rotate-0">
                  <Image
                    src="/images/hipaa-certified.jpg"
                    alt="CHPA — Certified HIPAA Privacy Associate: HIPAA compliance"
                    width={1250}
                    height={383}
                    className="h-auto w-[168px] rounded-md"
                  />
                </div>
                <div className="text-[12px] font-bold leading-snug text-slate-600">
                  <span className="block text-[10.5px] font-extrabold uppercase tracking-[0.16em] text-amber-600">
                    HIPAA Compliance
                  </span>
                  Certified HIPAA
                  <br />
                  Privacy Associate
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Offices */}
        <div className="mt-12 border-t-2 border-dashed border-navy-950/15 pt-8">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <Kicker>Where we are</Kicker>
            <span className="text-[12px] font-bold text-slate-500">
              Three cities · Two countries · One standard
            </span>
          </div>
          <div className="mt-5 grid gap-6 md:grid-cols-3 md:gap-0">
            {site.offices.map((o, i) => (
              <div
                key={o.city}
                className={
                  i > 0
                    ? 'md:border-l-2 md:border-dashed md:border-navy-950/15 md:pl-7'
                    : ''
                }
              >
                <div className="flex items-baseline gap-2">
                  <span className="font-display text-[13px] font-extrabold text-amber-500">
                    0{i + 1}
                  </span>
                  <span className="text-[10.5px] font-extrabold uppercase tracking-[0.18em] text-slate-500">
                    {o.country}
                  </span>
                </div>
                <div className="font-display mt-1 text-[22px] font-extrabold leading-tight tracking-tight text-navy-950 sm:text-[24px]">
                  {o.city}
                </div>
                <div className="mt-2 space-y-1 text-[13.5px] leading-relaxed text-slate-600">
                  {o.lines.map((line) => (
                    <p key={line}>{line}</p>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t-2 border-dashed border-navy-950/15 pt-6 text-[13px] text-slate-600 sm:flex-row">
          <span>
            © {new Date().getFullYear()} O-Max Staffing · A brand owned and operated by O-Max USA.
          </span>
          <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-3">
            {legalLinks.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className="font-semibold transition hover:text-navy-950 hover:underline hover:decoration-amber-400 hover:decoration-2 hover:underline-offset-4"
              >
                {l.label}
              </Link>
            ))}
            <a
              href="#"
              className="inline-flex items-center gap-1.5 rounded-full bg-navy-950 px-4 py-2 text-[12px] font-extrabold text-white transition hover:-translate-y-0.5 hover:bg-navy-800"
            >
              Back to top <ArrowUp size={13} />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
