import Image from 'next/image';
import Link from 'next/link';
import {
  Headset,
  Calculator,
  ClipboardList,
  TrendingUp,
  Users,
  Laptop,
  ArrowRight,
  ArrowUpRight,
  Check,
  MapPin,
  Quote,
  Languages,
  HeartHandshake,
  Award,
  Sparkles
} from 'lucide-react';
import HomeHero from '@/components/HomeHero';
import EmployeeQuotes from '@/components/EmployeeQuotes';
import { SectionHeading, StatsBand, CtaBand, FaqList, Eyebrow, btn } from '@/components/ui';
import { site, clientQuotes } from '@/lib/site';

const services = [
  {
    icon: Headset,
    title: 'Customer Support',
    desc: 'Bilingual phone, chat & email support trained on your brand voice and CSAT goals.',
    tags: ['24/7 coverage', 'CSAT-driven']
  },
  {
    icon: ClipboardList,
    title: 'Back-Office Operations',
    desc: 'Data entry, dispatch, scheduling, order processing — accurate and fast.',
    tags: ['SOP-trained', 'QA audited']
  },
  {
    icon: Calculator,
    title: 'Accounting & Bookkeeping',
    desc: 'AR/AP assistants, reconciliations, and CFO support that keeps books clean.',
    tags: ['QuickBooks', 'Detail-obsessed']
  },
  {
    icon: TrendingUp,
    title: 'Sales & Lead Gen',
    desc: 'SDRs, appointment setters, and follow-up professionals that fill your pipeline.',
    tags: ['Outbound', 'CRM fluent']
  },
  {
    icon: Users,
    title: 'HR & Recruiting Support',
    desc: 'Sourcing, screening, and onboarding coordination without the HR overhead.',
    tags: ['Scalable', 'Compliant']
  },
  {
    icon: Laptop,
    title: 'IT & Admin Support',
    desc: 'Virtual assistants, help-desk L1, and ops support in your time zone.',
    tags: ['Tech-savvy', 'Responsive']
  }
];

const steps = [
  { n: '01', t: 'Discovery call', d: 'We map your roles, KPIs, tools, and hours in a 30-minute call.' },
  { n: '02', t: 'Meet your team', d: 'Pre-vetted bilingual candidates interviewed to your criteria within days.' },
  { n: '03', t: 'Launch & train', d: 'We onboard to your SOPs with U.S.-based managers and QA from day one.' },
  { n: '04', t: 'Scale with ease', d: 'One invoice, monthly reporting — add or adjust seats whenever you need.' }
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

const aboutPoints = [
  { icon: Languages, t: 'Bilingual excellence', d: 'English-fluent professionals from the DR and Colombia.' },
  { icon: Award, t: 'Training accuracy', d: 'Role-specific academies certify teams on your SOPs.' },
  { icon: HeartHandshake, t: 'People-first retention', d: 'Coaching and career paths keep great people with you.' }
];

const iconTones = [
  'bg-amber-400 text-ink',
  'bg-navy-950 text-white',
  'bg-coral-500 text-ink',
  'bg-mist-300 text-ink'
];

const numberTones = [
  'bg-amber-400 text-ink',
  'bg-navy-950 text-white',
  'bg-coral-500 text-ink',
  'bg-mist-300 text-ink'
];

export default function HomePage() {
  return (
    <>
      <HomeHero />

      {/* Two pathways */}
      <section className="bg-white pb-16 pt-16 sm:pb-20 sm:pt-20">
        <div className="container-x grid gap-6 lg:grid-cols-2">
          {[
            {
              key: 'companies',
              kicker: 'For Companies',
              title: 'Build a dedicated team, without the overhead.',
              text: 'Skilled bilingual professionals who work your hours, learn your business, and are backed by U.S.-based managers — for one flat monthly rate.',
              items: [
                'Dedicated staff, trained on your SOPs',
                'U.S.-based managers & QA on every account',
                'Save up to 60% vs. a comparable U.S. hire'
              ],
              card: 'border-brand-100 bg-gradient-to-br from-brand-50 via-white to-white hover:border-brand-500/40',
              kickerColor: 'text-brand-600 before:bg-brand-500',
              num: 'text-brand-500',
              primary: { href: '/services', label: 'Explore Staffing Solutions', cls: btn.navy },
              secondary: { href: '/contact', label: 'Request a Quote', external: false }
            },
            {
              key: 'talent',
              kicker: 'For Talent',
              title: 'Build a career with room to grow.',
              text: 'Join a community of 850+ professionals collaborating with U.S.-based companies — with training, coaching, and real opportunities to advance.',
              items: [
                'Meaningful roles with U.S.-based companies',
                'Training, coaching & career advancement',
                'A supportive, people-first community'
              ],
              card: 'border-amber-200 bg-gradient-to-br from-amber-50 via-white to-white hover:border-amber-400/70',
              kickerColor: 'text-amber-600 before:bg-amber-400',
              num: 'text-amber-500',
              primary: { href: '/careers', label: 'Explore Careers', cls: btn.amber },
              secondary: { href: site.openPositions, label: 'See Open Positions', external: true }
            }
          ].map((c) => (
            <div
              key={c.key}
              className={`group flex flex-col rounded-[2rem] border-2 p-8 shadow-soft transition duration-300 hover:-translate-y-1 hover:shadow-card sm:p-10 ${c.card}`}
            >
              <span className={`pathway-kicker ${c.kickerColor}`}>{c.kicker}</span>
              <h2 className="font-display mt-5 text-2xl font-extrabold leading-[1.1] tracking-tight text-navy-950 sm:text-[30px]">
                {c.title}
              </h2>
              <p className="mt-3 max-w-md text-[15px] leading-relaxed text-slate-600">{c.text}</p>
              <ol className="mt-7 border-t border-slate-200/80">
                {c.items.map((item, i) => (
                  <li
                    key={item}
                    className="flex items-baseline gap-4 border-b border-slate-200/80 py-3.5 text-[15px] font-semibold text-navy-950"
                  >
                    <span className={`font-display w-6 shrink-0 text-[13px] font-extrabold ${c.num}`}>
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    {item}
                  </li>
                ))}
              </ol>
              <div className="mt-auto flex flex-wrap items-center gap-x-6 gap-y-3 pt-8">
                <Link href={c.primary.href} className={c.primary.cls}>
                  {c.primary.label}
                </Link>
                <a
                  href={c.secondary.href}
                  {...(c.secondary.external ? { target: '_blank', rel: 'noreferrer' } : {})}
                  className="text-[14.5px] font-extrabold text-navy-950 underline decoration-2 underline-offset-[6px] transition hover:text-brand-600"
                  style={{ textDecorationColor: c.key === 'talent' ? '#FFBD59' : '#0B6A9E' }}
                >
                  {c.secondary.label}
                </a>
              </div>
            </div>
          ))}
        </div>
      </section>

      <StatsBand note="Collaborating with U.S.-based companies for over a decade" />

      {/* About preview */}
      <section className="section-y bg-white">
        <div className="container-x grid items-center gap-14 lg:grid-cols-2 lg:gap-16">
          <div>
            <SectionHeading
              eyebrow="About O-Max"
              title={
                <>
                  Offshore staffing, <span className="marker-gold">redefined.</span>
                </>
              }
              sub="O-Max Staffing is a multinational offshore staffing service, recognized as one of the best in agent retention and training accuracy."
            />
            <p className="mt-5 max-w-xl text-[15.5px] leading-relaxed text-slate-600">
              With the rise in payroll costs, employee inconsistencies, HR hassles, and costly
              insurance premiums, O-Max has elevated offshore staffing to an entirely new level of
              professionalism and productivity.
            </p>

            <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
              {aboutPoints.map(({ icon: Icon, t, d }, i) => (
                <div key={t} className="flex gap-3.5 rounded-2xl bg-brand-50/70 p-4">
                  <span
                    className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full ${
                      iconTones[i % iconTones.length]
                    }`}
                  >
                    <Icon size={18} />
                  </span>
                  <span>
                    <span className="block text-[14.5px] font-extrabold text-navy-950">{t}</span>
                    <span className="mt-0.5 block text-[13px] leading-snug text-slate-600">{d}</span>
                  </span>
                </div>
              ))}
            </div>

            <Link href="/about" className={`${btn.link} mt-8`}>
              Learn more about O-Max <ArrowRight size={16} />
            </Link>
          </div>

          <div className="relative mx-auto w-full max-w-[440px] pb-10 lg:pb-0">
            <div className="absolute -right-5 -top-5 h-28 w-28 rounded-full bg-amber-400" />
            <div className="absolute -bottom-4 -left-4 h-20 w-20 rounded-full bg-coral-500" />
            <div className="relative z-10 aspect-[4/5] overflow-hidden rounded-[2.5rem] border-4 border-white shadow-card">
              <Image
                src="/images/photo-team-1.jpg"
                alt="O-Max Staffing team member at the office"
                width={900}
                height={1350}
                className="h-full w-full object-cover"
              />
            </div>
            <div className="absolute -bottom-2 right-0 z-20 w-[270px] rotate-[-2deg] rounded-2xl bg-navy-950 p-5 text-white shadow-xl transition duration-300 hover:rotate-0 sm:right-4 lg:-bottom-6 lg:-right-4">
              <Eyebrow dark>Our mission</Eyebrow>
              <p className="font-display mt-2.5 text-[16px] font-bold leading-snug">
                Empowering skilled professionals through impactful outsourcing opportunities.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="section-y bg-brand-50">
        <div className="container-x">
          <SectionHeading
            align="center"
            eyebrow="For Companies"
            title={
              <>
                One partner for every <span className="marker-gold">seat</span> you need to fill.
              </>
            }
            sub="Every hire is pre-vetted for English fluency, role skills, and culture fit — then trained on your exact workflows."
          />
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {services.map(({ icon: Icon, title, desc, tags }, i) => (
              <div
                key={title}
                className="card-fun rounded-[1.75rem] border-2 border-white bg-white p-7 shadow-soft hover:border-navy-950/10"
              >
                <span
                  className={`flex h-12 w-12 items-center justify-center rounded-2xl ${
                    iconTones[i % iconTones.length]
                  }`}
                >
                  <Icon size={22} />
                </span>
                <h3 className="font-display mt-5 text-[18px] font-extrabold text-navy-950">{title}</h3>
                <p className="mt-2 text-[14.5px] leading-relaxed text-slate-600">{desc}</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {tags.map((t) => (
                    <span
                      key={t}
                      className="rounded-full bg-brand-50 px-3 py-1 text-[11.5px] font-bold text-navy-900"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
          <div className="mt-11 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Link href="/services" className={btn.navy}>
              See All Services &amp; Pricing <ArrowRight size={17} />
            </Link>
            <Link href="/contact" className={btn.outline}>
              Get a Custom Quote
            </Link>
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
                className="card-fun relative rounded-[1.75rem] border-2 border-slate-100 bg-white p-6 shadow-soft xl:p-7"
              >
                <span
                  className={`font-display inline-flex h-12 w-12 items-center justify-center rounded-full text-[15px] font-extrabold ${
                    numberTones[i % numberTones.length]
                  }`}
                >
                  {s.n}
                </span>
                <h3 className="font-display mt-4 text-[17px] font-extrabold text-navy-950">{s.t}</h3>
                <p className="mt-2 text-[14px] leading-relaxed text-slate-600">{s.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Careers + employee voices */}
      <section className="section-y bg-brand-50">
        <div className="container-x">
          <div className="grid items-center gap-12 lg:grid-cols-[0.95fr_1.05fr] lg:gap-16">
            <div className="relative mx-auto hidden w-full max-w-[440px] pb-6 sm:block">
              <div className="absolute inset-x-0 top-0 aspect-[4/5] translate-x-4 translate-y-3 rotate-2 rounded-[2.5rem] bg-amber-400" />
              <div className="relative z-10 aspect-[4/5] -rotate-2 overflow-hidden rounded-[2.5rem] border-4 border-white shadow-card transition duration-300 hover:rotate-0">
                <Image
                  src="/images/photo-team-3.jpg"
                  alt="O-Max team member smiling at the office"
                  width={900}
                  height={1350}
                  loading="eager"
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="absolute -bottom-1 -left-5 z-20 rotate-[-3deg] rounded-2xl bg-navy-950 px-5 py-4 text-white shadow-card transition duration-300 hover:rotate-0">
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-400 text-ink">
                    <Sparkles size={19} />
                  </span>
                  <span>
                    <span className="font-display block text-[17px] font-extrabold leading-tight">
                      Your growth,
                    </span>
                    <span className="font-display block text-[17px] font-extrabold leading-tight text-amber-300">
                      our fuel.
                    </span>
                  </span>
                </div>
              </div>
            </div>

            <div>
              <SectionHeading
                eyebrow="For Talent · Careers at O-Max"
                title={
                  <>
                    Your growth is a <span className="marker-gold">lifelong adventure</span> with us.
                  </>
                }
                sub="We empower skilled professionals by providing meaningful outsourcing opportunities that foster growth, stability, and career advancement."
              />
              <div className="mt-7 grid gap-4 sm:grid-cols-2">
                {[
                  ['Career advancement', 'Clear paths and coaching that help you move up.'],
                  ['U.S.-based collaboration', 'Work alongside U.S. companies and teams.'],
                  ['Training & development', 'Role-specific academies build real, portable skills.'],
                  ['Supportive community', 'An approachable team that helps each other succeed.']
                ].map(([t, d], i) => (
                  <div key={t} className="flex gap-3">
                    <span
                      className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full ${
                        numberTones[i % numberTones.length]
                      }`}
                    >
                      <Check size={13} strokeWidth={3.5} />
                    </span>
                    <span>
                      <span className="block text-[14.5px] font-extrabold text-navy-950">{t}</span>
                      <span className="mt-0.5 block text-[13.5px] leading-snug text-slate-600">{d}</span>
                    </span>
                  </div>
                ))}
              </div>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                <Link href="/careers" className={btn.navy}>
                  Explore Careers <ArrowRight size={17} />
                </Link>
                <a href={site.openPositions} target="_blank" rel="noreferrer" className={btn.outline}>
                  See Open Positions <ArrowUpRight size={17} />
                </a>
              </div>
            </div>
          </div>

          <div className="mt-16">
            <EmployeeQuotes />
          </div>
        </div>
      </section>

      {/* Client results */}
      <section className="section-y bg-white">
        <div className="container-x">
          <SectionHeading
            align="center"
            eyebrow="Client Results"
            title="Trusted by U.S. businesses."
            sub="Real outcomes from teams built, trained, and supported by O-Max."
          />
          <div className="mx-auto mt-12 grid max-w-5xl gap-6 md:grid-cols-2">
            {clientQuotes.map((q, i) => (
              <figure
                key={q.name}
                className="card-fun flex flex-col rounded-[2rem] border-2 border-slate-100 bg-white p-8 shadow-soft"
              >
                <Quote size={24} className={i === 0 ? 'text-coral-500' : 'text-amber-500'} />
                <blockquote className="mt-4 flex-1 text-[15.5px] leading-relaxed text-slate-700">
                  “{q.quote}”
                </blockquote>
                <figcaption className="mt-6 border-t border-slate-100 pt-5">
                  <div className="text-[15px] font-extrabold text-navy-950">{q.name}</div>
                  <div className="mt-0.5 text-[13px] text-slate-500">{q.detail}</div>
                </figcaption>
              </figure>
            ))}
          </div>
          <div className="mt-10 grid gap-5 sm:grid-cols-3">
            {[
              ['Up to 60%', 'lower payroll cost vs. a comparable U.S. hire'],
              ['14 days', 'typical time from kickoff to a live team'],
              ['5 offices', 'redundant power, internet & secure workstations']
            ].map(([k, v], i) => (
              <div
                key={v}
                className={`rounded-[1.75rem] border-2 p-6 text-center ${
                  ['border-amber-200 bg-amber-50', 'border-brand-100 bg-brand-50', 'border-coral-100 bg-coral-50'][i]
                }`}
              >
                <div className="font-display text-[28px] font-extrabold text-navy-950">{k}</div>
                <div className="mt-1.5 text-[13.5px] leading-snug text-slate-600">{v}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Locations + FAQ */}
      <section className="section-y bg-brand-50">
        <div className="container-x">
          <SectionHeading
            align="center"
            eyebrow="Where we are"
            title="Five offices. Two countries. One standard."
            sub="State-of-the-art facilities in the Dominican Republic and Colombia, working your business hours."
          />
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {site.offices.map((o, i) => (
              <div
                key={o.city}
                className="card-fun rounded-[1.75rem] border-2 border-white bg-white p-6 shadow-soft"
              >
                <div className="flex items-center gap-3">
                  <span
                    className={`flex h-11 w-11 items-center justify-center rounded-full ${
                      iconTones[i % iconTones.length]
                    }`}
                  >
                    <MapPin size={19} />
                  </span>
                  <div>
                    <div className="font-display text-[16px] font-extrabold leading-tight text-navy-950">
                      {o.city}
                    </div>
                    <div className="text-[11px] font-extrabold uppercase tracking-[0.12em] text-slate-500">
                      {o.country}
                    </div>
                  </div>
                </div>
                <div className="mt-4 space-y-1.5 text-[14px] leading-relaxed text-slate-600">
                  {o.lines.map((line) => (
                    <p key={line}>{line}</p>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div className="mt-20 grid items-start gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-14">
            <div>
              <SectionHeading
                eyebrow="FAQ"
                title="Questions? Answered."
                sub="What companies ask most before their first hire — and how to reach us if you need more."
              />
              <div className="mt-6 rounded-[1.75rem] border-2 border-white bg-white p-6 shadow-soft">
                <p className="text-[14.5px] font-extrabold text-navy-950">Ready to talk it through?</p>
                <p className="mt-1 text-[14px] leading-relaxed text-slate-600">
                  Tell us the roles you need and we’ll send vetted profiles plus a flat-rate quote
                  within 48 hours.
                </p>
                <Link href="/contact" className={`${btn.link} mt-4`}>
                  Contact our team <ArrowRight size={16} />
                </Link>
              </div>
            </div>
            <FaqList items={faqs} />
          </div>
        </div>
      </section>

      <CtaBand
        eyebrow="Your growth, our fuel"
        title="Let’s build what’s next — together."
        sub="Whether you’re scaling a team or looking for your next career move, O-Max is ready to help."
      />
    </>
  );
}
