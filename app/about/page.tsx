import type { Metadata } from 'next';
import Link from 'next/link';
import {
  Asterisk,
  ArrowRight,
  Award,
  HeartHandshake,
  GraduationCap,
  Building2,
  Check
} from 'lucide-react';
import { PageHero, SectionHeading, StatsBand, CtaBand, Eyebrow, btn } from '@/components/ui';
import { site } from '@/lib/site';

export const metadata: Metadata = {
  title: 'About',
  description:
    'O-Max Staffing is a multinational offshore staffing service operating from the Dominican Republic and Colombia — recognized for agent retention and training accuracy.'
};

const values = [
  {
    icon: HeartHandshake,
    t: 'People-first retention',
    d: 'Career paths, coaching, and a supportive community — so your team stays with you. That’s why clients cite us for best-in-class retention.'
  },
  {
    icon: GraduationCap,
    t: 'Training accuracy',
    d: 'Role-specific academies for support, bookkeeping, sales, and ops. Professionals certify on your SOPs before taking live work.'
  },
  {
    icon: Award,
    t: 'U.S.-based leadership',
    d: 'Dynamic U.S.-based managers own hiring, QA, and performance. You get American accountability with nearshore value.'
  },
  {
    icon: Building2,
    t: 'Real infrastructure',
    d: '5 modern offices across Santiago, Puerto Plata, and Bogotá with redundant power, internet, and secure workstations.'
  }
];

const tones = [
  'bg-amber-400 text-ink',
  'bg-navy-950 text-white',
  'bg-coral-500 text-ink',
  'bg-mist-300 text-ink'
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About O-Max"
        title="Offshore staffing, redefined."
        sub="O-Max Staffing is a multinational offshore staffing service, recognized as one of the best in agent retention and training accuracy."
      >
        <Link href="/contact" className={btn.amber}>
          Work With Us <ArrowRight size={17} />
        </Link>
        <Link href="/careers" className={btn.outline}>
          Join Our Team <ArrowRight size={17} />
        </Link>
      </PageHero>

      {/* Story + mission */}
      <section className="section-y bg-white">
        <div className="container-x grid items-start gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
          <div>
            <SectionHeading
              eyebrow="Our story"
              title={
                <>
                  Building agile, professional, and{' '}
                  <span className="marker-gold">cost-effective</span> teams.
                </>
              }
            />
            <div className="mt-6 space-y-4 text-[15.5px] leading-relaxed text-slate-600">
              <p>
                With the rise in payroll costs, employee inconsistencies, HR hassles, and costly
                insurance premiums, O-Max has elevated offshore staffing to an entirely new level of
                professionalism and productivity.
              </p>
              <p>
                We’re here to help you build a more agile, friendly, and professional staff that
                communicates effectively, bridges language barriers, and reduces your business’s
                operational costs.
              </p>
              <p>
                Operating out of our state-of-the-art facilities in the Dominican Republic and
                Colombia, our dedicated and resourceful bilingual staff works around the clock to
                meet your company’s needs.
              </p>
            </div>

            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {[
                'U.S.-based managers, building skilled teams fast',
                'Bilingual excellence from the DR and Colombia',
                'People-first approach to careers and retention',
                'One flat monthly invoice with no HR overhead'
              ].map((item, i) => (
                <div key={item} className="flex items-start gap-2.5 text-[14.5px] text-slate-700">
                  <span
                    className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full ${
                      tones[i % tones.length]
                    }`}
                  >
                    <Check size={12} strokeWidth={3.5} />
                  </span>
                  {item}
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-5">
            <div className="rounded-[2rem] border-2 border-brand-100 bg-brand-50 p-8">
              <Eyebrow>Our mission</Eyebrow>
              <p className="mt-4 text-[15.5px] leading-relaxed text-slate-700">
                {site.mission} We empower skilled professionals by providing meaningful outsourcing
                opportunities that foster growth, stability, and career advancement. Through our
                people-first approach, we connect talent with impactful roles, ensuring professional
                development, job satisfaction, and long-term success in a thriving work environment.
              </p>
            </div>
            <div className="relative overflow-hidden rounded-[2rem] bg-navy-950 p-8 text-white">
              <Asterisk className="pointer-events-none absolute right-5 top-5 h-12 w-12 text-amber-400/80 animate-spin-slow" />
              <div className="relative">
                <Eyebrow dark>Our promise</Eyebrow>
                <p className="mt-4 text-[15.5px] leading-relaxed text-slate-100">
                  Skilled teams, fast. Transparent flat-rate pricing. U.S.-based managers guiding
                  every step. If someone isn’t a fit, we replace them fast — at no extra recruiting
                  cost.
                </p>
                <p className="font-display mt-5 text-[15px] font-extrabold text-amber-300">
                  Join O-Max — outsourcing that works.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <StatsBand note="Collaborating with U.S.-based companies for over a decade" />

      {/* Values */}
      <section className="section-y bg-white">
        <div className="container-x">
          <SectionHeading
            align="center"
            eyebrow="What drives us"
            title="The standard behind the service."
            sub="Four commitments shape every team we build and every career we support."
          />
          <div className="mt-12 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
            {values.map(({ icon: Icon, t, d }, i) => (
              <div
                key={t}
                className="card-fun rounded-[1.75rem] border-2 border-slate-100 bg-white p-7 shadow-soft"
              >
                <span
                  className={`flex h-12 w-12 items-center justify-center rounded-2xl ${
                    tones[i % tones.length]
                  }`}
                >
                  <Icon size={22} />
                </span>
                <h3 className="font-display mt-5 font-extrabold text-navy-950">{t}</h3>
                <p className="mt-2 text-[14px] leading-relaxed text-slate-600">{d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Two pathways */}
      <section className="section-y bg-brand-50">
        <div className="container-x">
          <SectionHeading
            align="center"
            eyebrow="Work with us"
            title={
              <>
                Two pathways. <span className="marker-gold">One community.</span>
              </>
            }
            sub="Whether you’re scaling a team or building your career, there’s a place for you at O-Max."
          />
          <div className="mt-12 grid gap-6 lg:grid-cols-2">
            <div className="card-fun rounded-[2rem] border-2 border-white bg-white p-8 shadow-soft sm:p-10">
              <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-amber-400 text-ink">
                <Building2 size={23} />
              </span>
              <h3 className="font-display mt-5 text-2xl font-extrabold text-navy-950">
                For companies looking for staffing
              </h3>
              <p className="mt-3 text-[15px] leading-relaxed text-slate-600">
                Build a dedicated team of bilingual professionals, trained on your workflows and
                supported by U.S.-based managers — live in as little as 14 days.
              </p>
              <ul className="mt-5 space-y-2.5 text-[14.5px] text-slate-700">
                {[
                  'Customer support, back office, accounting, sales & more',
                  'Up to 60% savings vs. a comparable U.S. hire',
                  'One flat monthly invoice'
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-amber-400 text-ink">
                      <Check size={12} strokeWidth={3.5} />
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
              <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-3">
                <Link href="/services" className={btn.navy}>
                  Explore Services <ArrowRight size={16} />
                </Link>
                <Link href="/contact" className={btn.link}>
                  Request a Quote <ArrowRight size={16} />
                </Link>
              </div>
            </div>

            <div className="card-fun rounded-[2rem] border-2 border-coral-500/20 bg-coral-50 p-8 sm:p-10">
              <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-coral-500 text-ink">
                <GraduationCap size={23} />
              </span>
              <h3 className="font-display mt-5 text-2xl font-extrabold text-navy-950">
                For professionals ready to grow
              </h3>
              <p className="mt-3 text-[15px] leading-relaxed text-slate-700">
                Join 850+ team members collaborating with U.S.-based companies — with training,
                coaching, and a community that helps each other succeed.
              </p>
              <ul className="mt-5 space-y-2.5 text-[14.5px] text-slate-800">
                {['Meaningful roles with U.S.-based companies', 'Training, coaching & career advancement', 'Offices in Santiago, Puerto Plata & Bogotá'].map(
                  (item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-coral-500 text-ink">
                        <Check size={12} strokeWidth={3.5} />
                      </span>
                      {item}
                    </li>
                  )
                )}
              </ul>
              <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-3">
                <Link href="/careers" className={btn.navy}>
                  Explore Careers <ArrowRight size={16} />
                </Link>
                <a href={site.openPositions} target="_blank" rel="noreferrer" className={btn.link}>
                  See Open Positions <ArrowRight size={16} />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <CtaBand
        title="Join O-Max — outsourcing that works."
        sub="For companies ready to scale, and professionals ready to grow."
      />
    </>
  );
}
