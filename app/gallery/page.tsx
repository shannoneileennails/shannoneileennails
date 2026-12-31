import type { Metadata } from 'next';
import Image from 'next/image';
import PageShell from '../../components/pageShell';
import { portfolio } from '../../data/portfolio';

export const metadata: Metadata = { title: 'Portfolio | Shannon Eileen' };

export default function GalleryPage() {
  return (
    <PageShell wide title="Portfolio" intro="Past designs and favorites.">
      <ul className="grid sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-10">
        {portfolio.map((piece, i) => (
          <li key={piece.imageUrl} className={i % 2 ? 'sm:translate-y-8' : ''}>
            <figure>
              <div className="nail relative aspect-[3/5] overflow-hidden border-4 border-butter">
                <Image src={piece.imageUrl} alt={piece.alt} fill sizes="(min-width: 1024px) 300px, (min-width: 640px) 50vw, 100vw" className="object-cover" />
              </div>
              <figcaption className="font-display text-2xl text-center mt-3">{piece.title}</figcaption>
            </figure>
          </li>
        ))}
      </ul>
    </PageShell>
  );
}
