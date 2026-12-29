import type { Metadata } from 'next';
import Link from 'next/link';
import {
  Asterisk,
  Check,
  CheckCircle2,
  ArrowRight,
  Headset,
  ClipboardList,
  Calculator,
  TrendingUp,
  ShieldCheck,
  UserCheck,
  RefreshCw,
  Quote,
  TrendingDown
} from 'lucide-react';
import { PageHero, SectionHeading, CtaBand, FaqList, btn } from '@/components/ui';
import { clientQuotes } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Services & Pricing',
  description:
    'Dedicated bilingual teams for customer experience, back office, finance, and sales — managed by U.S. leaders and trained to your SOPs for one flat monthly rate.'
};

const groups = [
  {
    icon: Headset,
    n: '01',
    title: 'Customer Experience',
    items: [
      'Bilingual phone / chat / email support',
      'Help-desk Tier 1 & follow-up',
      'CSAT, QA & calibration included',
      '24/7 & after-hours coverage'
    ]
  },
  {
    icon: ClipboardList,
    n: '02',
    title: 'Back Office & Operations',
    items: [
      'Data entry, dispatch & scheduling',
      'Order processing & invoicing support',
      'CRM cleanup & documentation',
      'Virtual assistants & admin pods'
    ]
  },
  {
    icon: Calculator,
    n: '03',
    title: 'Finance & Accounting',
    items: [
      'AR / AP assistants',
      'Reconciliations & reporting',
      'Payroll coordination',
      'CFO-assistant level support'
    ]
  },
  {
    icon: TrendingUp,
    n: '04',
    title: 'Growth & Sales',
    items: [
      'SDRs & appointment setters',
      'Lead research & enrichment',
      'CRM follow-up sequences',
      'Bilingual closer support'
    ]
  }
];

const included = [
  'Recruiting, hiring & replacements',
  'Training to your SOPs + QA audits',
  'Office, equipment, internet & power backup',
  'U.S.-based manager & reporting',
  'HR, attendance & compliance',
  'Scale up / down with 30-day notice'
];

const steps = [
  { n: '01', t: 'Discovery call', d: 'We map your roles, KPIs, tools, and hours in a 30-minute call.' },
  { n: '02', t: 'Meet your team', d: 'Pre-vetted bilingual candidates interviewed to your criteria within days.' },
  { n: '03', t: 'Launch & train', d: 'We onboard to your SOPs with U.S.-based managers and QA from day one.' },
  { n: '04', t: 'Scale with ease', d: 'One invoice, monthly reporting — add or adjust seats whenever you need.' }
];

const assurances = [
  {
    icon: ShieldCheck,
    t: 'U.S.-based management',
    d: 'American managers and QA leads own training, attendance, coaching, and reporting on every account.'
  },
  {
    icon: UserCheck,
    t: 'QA & continuous coaching',
    d: 'Structured audits and calibration keep quality high and catch issues before they reach your customers.'
  },
  {
    icon: RefreshCw,
    t: 'Fast replacements, no extra cost',
    d: 'If someone isn’t the right fit, we replace them quickly at no additional recruiting cost.'
  }
];

const faqs = [
  {
    q: 'How fast can I launch a team?',
    a: 'Most clients interview candidates within 5–7 days and go live in under 14 days. Larger teams are phased in with dedicated trainers and QA.'
  },
  {
    q: 'How much can I actually save?',
    a: 'Clients typically save 50–60% vs. a comparable U.S. hire once you factor salary, benefits, insurance, equipment, office space, and HR overhead — with one flat monthly invoice.'
  },
  {
    q: 'Who manages the staff day-to-day?',
    a: 'You direct daily priorities and KPIs; our U.S.-based managers handle hiring, training, attendance, QA, coaching, and replacements. You get reporting without the HR burden.'
  },
  {
    q: 'What if someone is not a fit?',
    a: 'We replace quickly at no extra recruiting cost. Continuous QA and coaching catch issues early, and our retention program keeps top performers with you long-term.'
  },
  {
    q: 'Where are teams located?',
    a: 'State-of-the-art facilities in Santiago and Puerto Plata (Dominican Republic) and Bogotá (Colombia) — same or adjacent U.S. time zones, working your business hours.'
  }
];

const tones = [
  'bg-amber-400 text-ink',
  'bg-navy-950 text-white',
  'bg-coral-500 text-ink',
  'bg-mist-300 text-ink'
];

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Services & Pricing"
        title="One partner for every seat you need to fill."
        sub="Dedicated full-time staff, managed by U.S. leaders, working your hours — for one flat monthly rate. No payroll tax, benefits, or HR overhead."
        meta={
          <span className="rounded-full bg-white shadow-soft px-4 py-2">
            Looking for a job instead?{' '}
            <Link href="/careers" className="font-extrabold text-coral-600 transition hover:text-coral-500">
              Explore Careers →
            </Link>
          </span>
        }
      >
        <Link href="/contact" className={btn.amber}>
          Get a Quote in 48 Hours <ArrowRight size={17} />
        </Link>
        <Link href="/about" className={btn.outline}>
          Why O-Max
        </Link>
      </PageHero>

      {/* Departments */}
      <section className="section-y bg-white">
        <div className="container-x">
          <SectionHeading
            align="center"
            eyebrow="Capabilities"
            title={
              <>
                Departments we <span className="marker-gold">build</span> for you.
              </>
            }
            sub="Dedicated professionals, trained on your tools and workflows, across the functions that keep your business running."
          />
          <div className="mt-12 grid gap-5 md:grid-cols-2">
            {groups.map(({ icon: Icon, n, title, items }, i) => (
              <div
                key={title}
                className="card-fun rounded-[2rem] border-2 border-slate-100 bg-white p-8 shadow-soft hover:border-navy-950/10"
              >
                <div className="flex items-start justify-between">
                  <span
                    className={`flex h-12 w-12 items-center justify-center rounded-2xl ${
                      tones[i % tones.length]
                    }`}
                  >
                    <Icon size={22} />
                  </span>
                  <span className="font-display rounded-full bg-brand-50 px-3 py-1 text-[12px] font-extrabold tracking-widest text-navy-950">
                    {n}
                  </span>
                </div>
                <h3 className="font-display mt-5 text-xl font-extrabold text-navy-950">{title}</h3>
                <ul className="mt-5 grid gap-3 sm:grid-cols-2">
                  {items.map((item) => (
                    <li key={item} className="flex gap-2.5 text-[14.5px] leading-snug text-slate-700">
                      <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-brand-50 text-brand-700">
                        <Check size={12} strokeWidth={3.5} />
                      </span>{' '}
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="section-y bg-brand-50">
        <div className="container-x grid items-center gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          <div>
            <SectionHeading
              eyebrow="Pricing model"
              title={
                <>
                  Simple, <span className="marker-gold">honest</span> pricing.
                </>
              }
              sub="One flat rate per dedicated seat. Recruiting, facilities, management, and HR are all included — no surprises."
            />
            <div className="mt-7 inline-flex items-center gap-3 rounded-full bg-amber-400 px-5 py-3.5 text-[14.5px] font-extrabold text-ink shadow-soft">
              <TrendingDown size={19} className="shrink-0" />
              Save up to 60% vs. a comparable U.S. hire
            </div>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <Link href="/contact" className={btn.navy}>
                Request a Custom Quote <ArrowRight size={17} />
              </Link>
            </div>
          </div>

          <div className="rounded-[2rem] border-2 border-white bg-white p-8 shadow-card sm:p-10">
            <h3 className="font-display text-lg font-extrabold text-navy-950">Every seat includes</h3>
            <ul className="mt-6 grid gap-4 sm:grid-cols-2">
              {included.map((t) => (
                <li key={t} className="flex gap-2.5 text-[14.5px] leading-snug text-slate-700">
                  <CheckCircle2 size={19} className="mt-0.5 shrink-0 text-brand-600" /> {t}
                </li>
              ))}
            </ul>
            <p className="mt-7 border-t border-slate-100 pt-5 text-[13.5px] leading-relaxed text-slate-500">
              Every engagement is scoped to your roles, hours, and volume — so pricing is tailored
              to your team. You receive one flat monthly invoice with no payroll tax, benefits, or
              workers’ comp overhead.
            </p>
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="section-y bg-white">
        <div className="container-x">
          <SectionHeading
            align="center"
            eyebrow="How it works"
            title="Live in 14 days. Zero HR lift."
            sub="A clear, managed process from your first call to a fully trained team."
          />
          <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {steps.map((s, i) => (
              <div
                key={s.n}
                className="card-fun rounded-[1.75rem] border-2 border-slate-100 bg-white p-6 shadow-soft xl:p-7"
              >
                <span
                  className={`font-display inline-flex h-12 w-12 items-center justify-center rounded-full text-[15px] font-extrabold ${
                    tones[i % tones.length]
                  }`}
                >
                  {s.n}
                </span>
                <h3 className="font-display mt-4 text-[17px] font-extrabold text-navy-950">{s.t}</h3>
                <p className="mt-2 text-[14px] leading-relaxed text-slate-600">{s.d}</p>
              </div>
            ))}
          </div>

          <div className="mt-6 grid gap-5 md:grid-cols-3">
            {assurances.map(({ icon: Icon, t, d }, i) => (
              <div key={t} className="rounded-[1.75rem] bg-brand-50 p-7">
                <span
                  className={`flex h-11 w-11 items-center justify-center rounded-full ${
                    tones[i % tones.length]
                  }`}
                >
                  <Icon size={20} />
                </span>
                <h3 className="font-display mt-4 text-[16px] font-extrabold text-navy-950">{t}</h3>
                <p className="mt-1.5 text-[14px] leading-relaxed text-slate-600">{d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Client results */}
      <section className="relative overflow-hidden bg-navy-900 py-16 text-white sm:py-24">
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-brand-500/20 via-transparent to-navy-950/60" />
        <Asterisk className="pointer-events-none absolute right-[6%] top-10 hidden h-14 w-14 text-amber-400/90 animate-spin-slow md:block" />
        <div className="container-x relative">
          <SectionHeading
            align="center"
            dark
            eyebrow="Client Results"
            title="Outcomes, not promises."
            sub="Real results from teams built, trained, and supported by O-Max."
          />
          <div className="mx-auto mt-12 grid max-w-5xl gap-6 md:grid-cols-2">
            {clientQuotes.map((q, i) => (
              <figure
                key={q.name}
                className="flex flex-col rounded-[2rem] border border-white/10 bg-white/[0.08] p-8 backdrop-blur-sm"
              >
                <Quote size={24} className={i === 0 ? 'text-coral-400' : 'text-amber-400'} />
                <blockquote className="mt-4 flex-1 text-[15.5px] leading-relaxed text-slate-100">
                  “{q.quote}”
                </blockquote>
                <figcaption className="mt-6 border-t border-white/10 pt-5">
                  <div className="text-[15px] font-extrabold text-white">{q.name}</div>
                  <div className="mt-0.5 text-[13px] text-slate-200">{q.detail}</div>
                </figcaption>
              </figure>
            ))}
          </div>
          <div className="mt-12 grid grid-cols-1 gap-5 border-t border-white/10 pt-10 text-center sm:grid-cols-3">
            {[
              ['Up to 60%', 'lower payroll cost vs. a U.S. hire'],
              ['14 days', 'typical launch time'],
              ['100+', 'U.S. clients that trust us']
            ].map(([k, v]) => (
              <div key={v} className="rounded-[1.75rem] bg-white/[0.07] px-5 py-6">
                <div className="font-display text-3xl font-extrabold text-amber-400 sm:text-4xl">{k}</div>
                <div className="mt-1.5 text-[14px] text-slate-100">{v}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="section-y bg-brand-50">
        <div className="container-x">
          <SectionHeading
            align="center"
            eyebrow="FAQ"
            title="Questions companies ask."
            sub="Everything you need to know before your first hire. Still curious? We’re one message away."
          />
          <div className="mx-auto mt-10 max-w-3xl">
            <FaqList items={faqs} />
          </div>
          <div className="mt-8 text-center">
            <Link href="/contact" className={`${btn.link} justify-center`}>
              Talk to our team <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      <CtaBand
        eyebrow="Your growth, our fuel"
        title="Ready to build your team?"
        sub="Tell us the roles you need. We’ll send vetted profiles and a flat-rate quote within 48 hours."
      />
    </>
  );
}
