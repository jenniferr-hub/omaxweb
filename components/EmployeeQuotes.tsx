import { Quote } from 'lucide-react';
import { employeeQuotes } from '@/lib/site';

const tones = [
  {
    card: 'bg-amber-400 text-ink',
    quote: 'text-ink/70',
    divider: 'border-ink/15',
    avatar: 'bg-ink text-amber-300'
  },
  {
    card: 'bg-mist-300 text-ink',
    quote: 'text-ink/70',
    divider: 'border-ink/15',
    avatar: 'bg-ink text-mist-100'
  },
  {
    card: 'bg-coral-500 text-ink',
    quote: 'text-ink/70',
    divider: 'border-ink/15',
    avatar: 'bg-ink text-coral-400'
  }
];

export default function EmployeeQuotes() {
  return (
    <div className="grid gap-5 md:grid-cols-3">
      {employeeQuotes.map((q, i) => {
        const t = tones[i % tones.length];
        return (
          <figure key={q.name} className={`card-fun flex flex-col rounded-[2rem] p-7 ${t.card}`}>
            <Quote size={24} className={t.quote} />
            <blockquote className="mt-4 flex-1 text-[15.5px] font-semibold leading-relaxed">
              “{q.quote}”
            </blockquote>
            <figcaption className={`mt-6 flex items-center gap-3 border-t pt-5 ${t.divider}`}>
              <span
                className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-[12px] font-extrabold ${t.avatar}`}
              >
                {q.initials}
              </span>
              <span>
                <span className="block text-[14.5px] font-extrabold">{q.name}</span>
                <span className="block text-[13px] font-medium opacity-80">{q.role}</span>
              </span>
            </figcaption>
          </figure>
        );
      })}
    </div>
  );
}
