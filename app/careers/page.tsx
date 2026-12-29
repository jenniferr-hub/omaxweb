import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import {
  Asterisk,
  ArrowUpRight,
  ArrowRight,
  Building2,
  Check,
  Globe2,
  GraduationCap,
  HeartHandshake,
  Mail,
  MessageCircle,
  ShieldCheck,
  TrendingUp
} from 'lucide-react';
import ApplicationForm from '@/components/ApplicationForm';
import EmployeeQuotes from '@/components/EmployeeQuotes';
import { PageHero, SectionHeading, CtaBand, FaqList, Eyebrow, btn } from '@/components/ui';
import { site } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Careers',
  description:
    'Build a career with O-Max Staffing. Explore meaningful roles with U.S.-based companies across the Dominican Republic and Colombia — with training, coaching, and room to grow.',
  openGraph: {
    title: 'Careers at O-Max Staffing | Your growth is a lifelong adventure with us',
    description:
      'Join 850+ professionals collaborating with U.S.-based companies. See open positions and apply today.'
  }
};

const reasons = [
  {
    icon: TrendingUp,
    t: 'Career advancement',
    d: 'Clear paths, coaching, and real opportunities to grow into new roles.'
  },
  {
    icon: Globe2,
    t: 'U.S.-based collaboration',
    d: 'Work alongside U.S. companies and international teams every day.'
  },
  {
    icon: GraduationCap,
    t: 'Training & development',
    d: 'Role-specific academies certify you on real skills before live work.'
  },
  {
    icon: HeartHandshake,
    t: 'Supportive community',
    d: 'An approachable, committed team where everyone helps each other succeed.'
  },
  {
    icon: Building2,
    t: 'Modern workplaces',
    d: '5 offices across Santiago, Puerto Plata, and Bogotá with redundant power and internet.'
  },
  {
    icon: ShieldCheck,
    t: 'Stability you can count on',
    d: '10+ years in operation and 100+ U.S. clients who trust us.'
  }
];

const hiringSteps = [
  {
    n: '01',
    t: 'Apply',
    d: 'Browse open positions, message us on WhatsApp, or email your CV to apply@omaxstaffing.com.'
  },
  {
    n: '02',
    t: 'Recruiter conversation',
    d: 'A quick call to learn about your experience, goals, and English proficiency.'
  },
  {
    n: '03',
    t: 'Role interview',
    d: 'Meet the team and show your skills in a practical interview for the role.'
  },
  {
    n: '04',
    t: 'Onboarding & training',
    d: 'Get welcomed into the O-Max community and trained for your new role.'
  }
];

const faqs = [
  {
    q: 'Do I need to speak fluent English?',
    a: 'Many of our roles serve U.S.-based clients and require strong written and spoken English. Some back-office and support roles have different requirements, so we encourage you to apply and our recruiting team will help find the best fit.'
  },
  {
    q: 'What roles do you hire for?',
    a: 'Customer support, back office and admin, accounting and finance, sales and lead generation, HR support, and IT and admin support — plus other operational roles as our clients grow.'
  },
  {
    q: 'Where are your offices?',
    a: 'We operate five offices across Santiago de los Caballeros and Puerto Plata in the Dominican Republic, and Bogotá, Colombia.'
  },
  {
    q: 'Is training provided?',
    a: 'Yes. Role-specific academies and coaching certify you on the skills and processes you need before you begin live work.'
  },
  {
    q: 'How long does the hiring process take?',
    a: 'It varies by role and client need. Many candidates move from application to interview within days and start after onboarding and training.'
  },
  {
    q: 'How do I apply?',
    a: 'Apply online at clients.omaxstaffing.com/apply, check our open positions page, message us on WhatsApp for the Dominican Republic or Colombia, or email your CV to apply@omaxstaffing.com.'
  }
];

const tones = [
  'bg-amber-400 text-ink',
  'bg-navy-950 text-white',
  'bg-coral-500 text-ink',
  'bg-mist-300 text-ink'
];

export default function CareersPage() {
  return (
    <>
      <PageHero
        eyebrow="Careers at O-Max"
        title="Your growth is a lifelong adventure with us."
        sub="We empower skilled professionals by providing meaningful outsourcing opportunities that foster growth, stability, and career advancement."
        meta={
          <>
            <span className="flex items-center gap-2 rounded-full bg-white shadow-soft px-3.5 py-1.5">
              <span className="h-1.5 w-1.5 rounded-full bg-amber-400" /> 850+ team members
            </span>
            <span className="flex items-center gap-2 rounded-full bg-white shadow-soft px-3.5 py-1.5">
              <span className="h-1.5 w-1.5 rounded-full bg-coral-400" /> 5 offices in DR &amp; Colombia
            </span>
            <span className="flex items-center gap-2 rounded-full bg-white shadow-soft px-3.5 py-1.5">
              <span className="h-1.5 w-1.5 rounded-full bg-mist-300" /> Collaborating with U.S.-based companies
            </span>
          </>
        }
      >
        <a href={site.openPositions} target="_blank" rel="noreferrer" className={btn.amber}>
          See Open Positions <ArrowUpRight size={17} />
        </a>
        <a href={site.applyUrl} target="_blank" rel="noreferrer" className={btn.outline}>
          Apply Now <ArrowUpRight size={17} />
        </a>
      </PageHero>

      {/* Why O-Max */}
      <section className="section-y bg-white">
        <div className="container-x">
          <SectionHeading
            align="center"
            eyebrow="Why O-Max"
            title={
              <>
                Build a career with <span className="marker-gold">room to grow.</span>
              </>
            }
            sub="Through our people-first approach, we connect talent with impactful roles — ensuring professional development, job satisfaction, and long-term success in a thriving work environment."
          />
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {reasons.map(({ icon: Icon, t, d }, i) => (
              <div
                key={t}
                className="card-fun rounded-[1.75rem] border-2 border-slate-100 bg-white p-7 shadow-soft hover:border-navy-950/10"
              >
                <span
                  className={`flex h-12 w-12 items-center justify-center rounded-2xl ${
                    tones[i % tones.length]
                  }`}
                >
                  <Icon size={22} />
                </span>
                <h3 className="font-display mt-5 text-[18px] font-extrabold text-navy-950">{t}</h3>
                <p className="mt-2 text-[14.5px] leading-relaxed text-slate-600">{d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Life at O-Max + employee voices */}
      <section className="section-y bg-brand-50">
        <div className="container-x">
          <SectionHeading
            align="center"
            eyebrow="Life at O-Max"
            title="Real people. Real growth."
            sub="Our people are the heart of O-Max — and their stories say it best."
          />

          <div className="mt-12 grid gap-5 sm:grid-cols-3">
            {[
              {
                src: '/images/photo-team-2.jpg',
                alt: 'O-Max team member standing in front of the O-Max Staffing office wall',
                tilt: 'rotate-[-1.5deg]'
              },
              {
                src: '/images/photo-team-3.jpg',
                alt: 'O-Max team member smiling in the office',
                tilt: 'rotate-[1.5deg]'
              },
              {
                src: '/images/photo-team-1.jpg',
                alt: 'O-Max team member wearing an O-Max Staffing lanyard',
                tilt: 'rotate-[-1.5deg]'
              }
            ].map((p) => (
              <div
                key={p.src}
                className={`relative aspect-[4/5] overflow-hidden rounded-[2rem] border-4 border-white shadow-card transition duration-300 hover:rotate-0 ${p.tilt}`}
              >
                <Image
                  src={p.src}
                  alt={p.alt}
                  width={900}
                  height={1350}
                  className="h-full w-full object-cover"
                />
              </div>
            ))}
          </div>

          <div className="mt-8">
            <EmployeeQuotes />
          </div>
        </div>
      </section>

      {/* Hiring process */}
      <section className="section-y bg-white">
        <div className="container-x">
          <SectionHeading
            align="center"
            eyebrow="How hiring works"
            title="From application to day one."
            sub="A straightforward process designed to help you find the right role and start strong."
          />
          <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {hiringSteps.map((s, i) => (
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
        </div>
      </section>

      {/* Open positions + application */}
      <section id="apply" className="section-y bg-brand-50">
        <div className="container-x grid items-start gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-10">
          <div className="relative overflow-hidden rounded-[2rem] bg-navy-950 p-8 text-white sm:p-10">
            <Asterisk className="pointer-events-none absolute right-5 top-5 hidden h-12 w-12 text-amber-400/80 animate-spin-slow sm:block" />
            <div className="relative">
              <Eyebrow dark>Open Positions</Eyebrow>
              <h2 className="font-display mt-4 text-2xl font-extrabold tracking-tight sm:text-[30px] sm:leading-[1.12]">
                Ready to join the team?
              </h2>
              <p className="mt-3 text-[15px] leading-relaxed text-slate-100">
                We hire for customer support, back office, accounting, sales, HR, and IT roles
                across the Dominican Republic and Colombia.
              </p>

              <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                <a
                  href={site.applyUrl}
                  target="_blank"
                  rel="noreferrer"
                  className={btn.amber}
                >
                  Apply Now <ArrowUpRight size={17} />
                </a>
                <a
                  href={site.openPositions}
                  target="_blank"
                  rel="noreferrer"
                  className={btn.outlineLight}
                >
                  See Open Positions
                </a>
              </div>
              <p className="mt-2.5 text-[12.5px] font-medium text-slate-200">
                Applications are taken through our recruiting portal. Open positions are updated regularly by our recruiting team.
              </p>

              <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
                <div className="rounded-2xl border border-white/15 bg-white/10 p-5">
                  <div className="text-[11px] font-extrabold uppercase tracking-[0.14em] text-amber-300">
                    Dominican Republic
                  </div>
                  <div className="font-display mt-1.5 text-[16px] font-extrabold">Join us — DR</div>
                  <a href={site.phoneDRHref} className="mt-1 block text-[13.5px] text-slate-100 hover:text-amber-300">
                    {site.phoneDR}
                  </a>
                  <a
                    href={site.whatsappDR}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-3 inline-flex items-center gap-1.5 text-[13.5px] font-extrabold text-amber-300 transition hover:text-amber-200"
                  >
                    <MessageCircle size={15} /> Chat on WhatsApp
                  </a>
                </div>
                <div className="rounded-2xl border border-white/15 bg-white/10 p-5">
                  <div className="text-[11px] font-extrabold uppercase tracking-[0.14em] text-amber-300">
                    Colombia
                  </div>
                  <div className="font-display mt-1.5 text-[16px] font-extrabold">Join us — CO</div>
                  <a href={site.phoneCOHref} className="mt-1 block text-[13.5px] text-slate-100 hover:text-amber-300">
                    {site.phoneCO}
                  </a>
                  <a
                    href={site.whatsappCO}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-3 inline-flex items-center gap-1.5 text-[13.5px] font-extrabold text-amber-300 transition hover:text-amber-200"
                  >
                    <MessageCircle size={15} /> Chat on WhatsApp
                  </a>
                </div>
              </div>

              <a
                href={`mailto:${site.emailJobs}`}
                className="mt-7 flex items-start gap-2.5 border-t border-white/10 pt-6 text-[14px] text-slate-100 transition hover:text-amber-300"
              >
                <Mail size={16} className="mt-0.5 shrink-0 text-amber-400" />
                <span>
                  Email your CV to <span className="font-extrabold text-white">{site.emailJobs}</span>
                </span>
              </a>
            </div>
          </div>

          <div className="rounded-[2rem] border-2 border-white bg-white p-8 shadow-card sm:p-10">
            <h2 className="font-display text-2xl font-extrabold text-navy-950">
              Join Our Team
            </h2>
            <p className="mt-1.5 text-[14.5px] leading-relaxed text-slate-600">
              Complete the form below to apply. All fields are required.
            </p>
            <div className="mt-6">
              <ApplicationForm />
            </div>
          </div>
        </div>
      </section>

      {/* Applicant FAQ */}
      <section className="section-y bg-white">
        <div className="container-x">
          <SectionHeading
            align="center"
            eyebrow="Applicant FAQ"
            title="Questions from applicants."
            sub="What to expect when you apply to O-Max Staffing."
          />
          <div className="mx-auto mt-10 max-w-3xl">
            <FaqList items={faqs} />
          </div>
          <div className="mt-8 text-center">
            <Link href="/about" className={`${btn.link} justify-center`}>
              Learn more about life at O-Max <ArrowRight size={16} />
            </Link>
          </div>
          <p className="mx-auto mt-4 flex max-w-xl items-center justify-center gap-2 text-center text-[13.5px] text-slate-500">
            <Check size={15} className="shrink-0 text-brand-600" /> O-Max Staffing is committed to a
            people-first, supportive workplace.
          </p>
        </div>
      </section>

      <CtaBand
        eyebrow="Your next chapter"
        title="Your next chapter starts here."
        sub="Explore open roles or send us your CV — we’d love to hear your story."
        primary={{ label: 'See Open Positions', href: site.openPositions, external: true }}
        secondary={{ label: 'Email Your CV', href: `mailto:${site.emailJobs}` }}
      />
    </>
  );
}
