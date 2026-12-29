import Image from 'next/image';
import Link from 'next/link';
import {
  ArrowRight,
  Check,
  Users,
  Award,
  Headset,
  ClipboardList,
  Calculator,
  TrendingUp,
  UserSearch,
  Laptop,
  Languages,
  Sparkles
} from 'lucide-react';
import { btn } from '@/components/ui';
import RotatingWord from '@/components/RotatingWord';

const marqueeItems = [
  'Customer Support',
  'Back Office',
  'Accounting & Bookkeeping',
  'Sales & Lead Gen',
  'HR & Recruiting',
  'IT & Admin',
  'Bilingual Pros'
];

const marqueeStyle = [
  { icon: Headset, chip: 'bg-amber-400 sm:-rotate-2', iconWrap: 'bg-ink text-amber-300' },
  { icon: ClipboardList, chip: 'bg-white sm:rotate-1', iconWrap: 'bg-brand-50 text-brand-600' },
  { icon: Calculator, chip: 'bg-coral-500 sm:-rotate-1', iconWrap: 'bg-white text-coral-600' },
  { icon: TrendingUp, chip: 'bg-brand-100 sm:rotate-2', iconWrap: 'bg-navy-950 text-amber-300' },
  { icon: UserSearch, chip: 'bg-amber-400 sm:-rotate-2', iconWrap: 'bg-ink text-amber-300' },
  { icon: Laptop, chip: 'bg-white sm:rotate-1', iconWrap: 'bg-coral-100 text-coral-600' },
  { icon: Languages, chip: 'bg-coral-500 sm:-rotate-1', iconWrap: 'bg-white text-coral-600' }
];

export default function HomeHero() {
  return (
    <section className="hero-light relative overflow-hidden text-navy-950">
      <div className="container-x relative grid items-center gap-14 pb-16 pt-12 sm:pt-16 lg:grid-cols-[1.05fr_0.95fr] lg:gap-10 lg:pb-20 lg:pt-20">
        <div>
          <span className="animate-rise hero-kicker" style={{ animationDelay: '0ms' }}>
            Offshore Staffing Redefined
          </span>

          <h1 className="font-display h-display text-balance mt-6 text-[40px] font-extrabold leading-[1.0] tracking-tight sm:text-[44px] xl:text-[64px]">
            <span className="animate-rise block" style={{ animationDelay: '120ms' }}>
              World-class
            </span>
            <span className="animate-rise block" style={{ animationDelay: '240ms' }}>
              <RotatingWord
                words={['support', 'sales', 'accounting', 'back-office', 'admin']}
                className="text-brand-500"
              />{' '}
              teams.
            </span>
            <span className="animate-rise block" style={{ animationDelay: '360ms' }}>
              <span className="marker-gold">Meaningful careers.</span>
            </span>
          </h1>

          <p
            className="animate-rise mt-6 max-w-xl text-[17px] leading-relaxed text-slate-600"
            style={{ animationDelay: '480ms' }}
          >
            O-Max Staffing connects U.S. companies with dedicated, bilingual professionals in the{' '}
            <span className="font-bold text-navy-950">Dominican Republic and Colombia</span> — and
            empowers those professionals with careers that grow.
          </p>

          <div
            className="animate-rise mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap"
            style={{ animationDelay: '600ms' }}
          >
            <Link href="/contact" className={`${btn.amber} btn-shine group`}>
              Hire Talent
              <ArrowRight size={17} className="transition-transform group-hover:translate-x-1" />
            </Link>
            <Link href="/careers" className={`${btn.outline} group`}>
              Explore Careers
              <ArrowRight size={17} className="transition-transform group-hover:translate-x-1" />
            </Link>
          </div>

          <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2.5 text-[13.5px] font-semibold text-slate-700">
            {['U.S.-based managers & QA', 'Same time zone as your team', 'One flat monthly invoice'].map(
              (item, i) => (
                <li
                  key={item}
                  className="animate-rise flex items-center gap-2"
                  style={{ animationDelay: `${720 + i * 110}ms` }}
                >
                  <span className="flex h-5 w-5 items-center justify-center rounded-md bg-amber-400 text-ink">
                    <Check size={12} strokeWidth={3.5} />
                  </span>
                  {item}
                </li>
              )
            )}
          </ul>
        </div>

        <div className="animate-pop-in relative mx-auto w-full max-w-[430px]" style={{ animationDelay: '250ms' }}>
          <div className="relative z-10 aspect-[4/5] overflow-hidden rounded-[2.5rem] border-[6px] border-white shadow-card">
            <Image
              src="/images/photo-team-2.jpg"
              alt="O-Max Staffing team member in front of the O-Max office wall"
              width={900}
              height={1350}
              priority
              className="animate-kenburns h-full w-full object-cover"
            />
          </div>

          {/* Floating stickers */}
          <div className="animate-floaty absolute -left-3 bottom-8 z-20 flex w-[250px] items-start gap-3 rounded-2xl bg-white p-4 text-ink shadow-card sm:-left-10">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-amber-400 text-ink">
              <Users size={19} />
            </span>
            <span>
              <span className="font-display block text-[16px] font-extrabold leading-tight">
                850+ team members
              </span>
              <span className="mt-1 block text-[12px] leading-snug text-slate-600">
                Across 5 offices in the Dominican Republic &amp; Colombia
              </span>
            </span>
          </div>

          <div className="animate-floaty-delayed absolute -right-2 top-6 z-20 flex items-center gap-2 rounded-full bg-white px-4 py-2.5 text-[13px] font-extrabold text-navy-950 shadow-card sm:-right-6">
            <span className="pulse-dot h-2 w-2 rounded-full bg-coral-500" />
            Hiring now · DR &amp; CO
          </div>

          <div className="animate-wiggle absolute -bottom-5 -right-2 z-20 hidden items-center gap-2 rounded-2xl bg-navy-950 px-4 py-3 text-white shadow-card sm:flex">
            <Award size={20} className="text-amber-400" />
            <span className="leading-none">
              <span className="font-display block text-[20px] font-extrabold">10+</span>
              <span className="text-[10px] font-extrabold uppercase tracking-[0.12em] text-slate-200">
                years
              </span>
            </span>
          </div>
        </div>
      </div>

      {/* Marquee ribbon */}
      <div className="marquee-band relative bg-gradient-to-r from-amber-50 via-white to-brand-50 py-4 sm:py-5">
        <div className="marquee-fade -my-2.5 flex overflow-hidden py-2.5">
          <div className="animate-marquee flex shrink-0 items-center gap-4 pr-4">
            {[...marqueeItems, ...marqueeItems].map((item, i) => {
              const { icon: Icon, chip, iconWrap } = marqueeStyle[i % marqueeItems.length];
              return (
                <span key={i} className="flex items-center gap-4">
                  <span
                    aria-hidden={i >= marqueeItems.length}
                    className={`flex items-center gap-2.5 whitespace-nowrap rounded-2xl border-2 border-ink/10 py-1.5 pl-1.5 pr-4 text-[13px] font-extrabold text-ink shadow-[3px_3px_0_rgba(18,31,54,0.18)] transition-transform duration-200 hover:scale-105 ${chip}`}
                  >
                    <span
                      className={`flex h-7 w-7 items-center justify-center rounded-xl ${iconWrap}`}
                    >
                      <Icon size={14} strokeWidth={2.5} />
                    </span>
                    {item}
                  </span>
                  <Sparkles
                    size={15}
                    aria-hidden="true"
                    className="shrink-0 text-amber-500"
                  />
                </span>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
