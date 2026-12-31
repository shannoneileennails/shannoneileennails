import type { Metadata } from 'next';
import Link from 'next/link';
import PageShell from '../../components/pageShell';
import { about } from '../../data/content';

export const metadata: Metadata = { title: 'About | Shannon Eileen' };

export default function AboutPage() {
  return (
    <PageShell title="About">
      <div className="space-y-5 text-lg leading-relaxed max-w-prose mx-auto">
        {about.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
        <p>
          <Link href="/gallery" className="underline underline-offset-4">See my past designs</Link>
        </p>
      </div>
    </PageShell>
  );
}
