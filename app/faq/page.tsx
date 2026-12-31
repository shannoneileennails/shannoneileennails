import type { Metadata } from 'next';
import PageShell from '../../components/pageShell';
import { faqs } from '../../data/content';

export const metadata: Metadata = { title: 'FAQ | Shannon Eileen' };

export default function FaqPage() {
  return (
    <PageShell title="Questions">
      <div className="divide-y divide-butter/25">
        {faqs.map(({ q, a }) => (
          <details key={q} className="group py-4">
            <summary className="flex justify-between gap-4 cursor-pointer list-none text-lg font-semibold">
              {q}
              <span aria-hidden="true" className="nail shrink-0 mt-1 w-3 h-5 border border-butter group-open:bg-butter" />
            </summary>
            <p className="mt-3 text-neutral-100">{a}</p>
          </details>
        ))}
      </div>
    </PageShell>
  );
}
