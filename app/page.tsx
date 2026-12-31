import Link from 'next/link';
import { mockSets } from '../data/mockSets';

export default function HomePage() {
  return (
    <main className="flex-1 px-6 py-12">
      <div className="max-w-5xl mx-auto">
        {/* Centered Editorial Intro */}
        <section className="text-center mb-14 space-y-3">
          <p className="text-xs uppercase tracking-[0.3em] text-neutral-200">
            Handcrafted Press-On Nail Art &amp; Limited Drops
          </p>
          <h1 className="font-sans text-4xl sm:text-5xl tracking-widest">
            Current Collection
          </h1>
        </section>

        {/* Gallery Grid */}
        <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {mockSets.map((set) => (
            <Link
              key={set.id}
              href={`/sets/${set.slug}`}
              className="group block border border-white/15 bg-neutral-950/55 backdrop-blur-md p-4 transition hover:border-white/40"
            >
              <div className="aspect-square bg-neutral-900/80 mb-4 overflow-hidden">
                <img
                  src={set.imageUrl}
                  alt={set.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                />
              </div>

              <div className="flex items-start justify-between gap-2">
                <div>
                  <h2 className="text-xl tracking-wide">
                    {set.title}
                  </h2>
                  <p className="text-sm text-neutral-300 mt-1">${set.price}</p>
                </div>
                <span className="text-[11px] uppercase tracking-widest px-2.5 py-1 border border-white/25 text-neutral-200">
                  {set.status}
                </span>
              </div>
            </Link>
          ))}
        </section>
      </div>
    </main>
  );
}

