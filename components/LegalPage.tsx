import { ReactNode } from 'react';
import { PageHero } from '@/components/ui';

export default function LegalPage({
  eyebrow,
  title,
  effectiveDate,
  children
}: {
  eyebrow: string;
  title: string;
  effectiveDate?: string;
  children: ReactNode;
}) {
  return (
    <>
      <PageHero
        eyebrow={eyebrow}
        title={title}
        sub={effectiveDate ? `Effective Date: ${effectiveDate}` : undefined}
      />
      <section className="section-y bg-white">
        <div className="container-x max-w-3xl">
          <div className="space-y-8 text-[15px] leading-relaxed text-slate-600 [&_a]:font-semibold [&_a]:text-brand-700 [&_a]:underline [&_h2]:font-display [&_h2]:text-xl [&_h2]:font-bold [&_h2]:text-navy-950 [&_li]:marker:text-brand-600 [&_ul]:list-disc [&_ul]:space-y-2 [&_ul]:pl-5">
            {children}
          </div>
        </div>
      </section>
    </>
  );
}
