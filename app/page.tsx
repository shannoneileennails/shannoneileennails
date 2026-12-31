import Link from 'next/link';
import Image from 'next/image';
import { mockSets, remaining } from '../data/mockSets';
import SetCard from '../components/setCard';

// Five nails, thumb to pinky. Heights and tilts follow the arc of fingertips.
const hand = [
  { label: 'About', href: '/about', fill: 'bg-trench text-butter', pose: 'lg:translate-y-24 lg:-rotate-12', photo: null },
  { label: 'Portfolio', href: '/gallery', fill: 'text-butter', pose: 'lg:translate-y-6 lg:-rotate-6', photo: '/product/cherry-ice.jpeg' },
  { label: 'Shop', href: '/shop', fill: 'text-butter', pose: '', photo: '/product/pinstripe-blob.jpeg' },
  { label: 'Sizing', href: '/sizing', fill: 'bg-butter text-deep', pose: 'lg:translate-y-6 lg:rotate-6', photo: null },
  { label: 'FAQ', href: '/faq', fill: 'bg-deep text-butter', pose: 'lg:translate-y-20 lg:rotate-12', photo: null },
];

export default function HomePage() {
  const available = mockSets.filter((set) => remaining(set) > 0);

  return (
    <main className="flex-1 overflow-x-clip">
      <section className="px-4 pt-10 pb-20 lg:pb-36 text-center">
        <h1 className="font-display text-6xl sm:text-8xl lg:text-9xl leading-none [text-shadow:0_4px_24px_rgb(18_43_68)]">
          Shannon Eileen
        </h1>
        <p className="mt-4 text-lg text-white [text-shadow:0_2px_12px_rgb(18_43_68)]">
          Hand-painted press-on nail art, made in small batches.
        </p>

        <nav aria-label="Explore" className="mt-12 mx-auto max-w-5xl flex flex-wrap justify-center items-start gap-3 sm:gap-5">
          {hand.map((nail) => (
            <Link
              key={nail.href}
              href={nail.href}
              className={`group block w-[29%] sm:w-40 lg:w-44 ${nail.pose}`}
            >
              <span
                className={`nail gloss relative flex items-end justify-center aspect-[1/2] overflow-hidden border-4 border-butter shadow-2xl shadow-trench/70 transition-transform duration-300 motion-safe:group-hover:-translate-y-4 motion-safe:group-focus-visible:-translate-y-4 ${nail.fill}`}
              >
                {nail.photo && (
                  <>
                    <Image src={nail.photo} alt="" fill sizes="180px" loading="eager" className="object-cover" />
                    <span className="absolute inset-0 bg-gradient-to-t from-trench/95 via-trench/10 to-transparent" />
                  </>
                )}
                <span className="relative font-display text-xl sm:text-3xl pb-[22%]">{nail.label}</span>
              </span>
            </Link>
          ))}
        </nav>
      </section>

      <section className="bg-deep/95 rounded-t-[50%_4rem] px-6 pt-20 pb-16">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-display text-5xl text-center mb-10">
            {available.length ? 'In the shop now' : 'This drop is sold out'}
          </h2>
          <div className="flex flex-wrap justify-center gap-8">
            {available.slice(0, 3).map((set) => (
              <div key={set.id} className="w-full max-w-[17rem]">
                <SetCard set={set} />
              </div>
            ))}
          </div>
          <p className="text-center mt-10">
            <Link href="/shop" className="inline-block rounded-full bg-butter text-deep font-semibold px-8 py-3 hover:bg-white transition-colors">
              See the whole collection
            </Link>
          </p>
        </div>
      </section>
    </main>
  );
}
