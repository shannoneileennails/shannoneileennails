import Link from 'next/link';
import Image from 'next/image';
import { NailSet, remaining } from '../data/mockSets';
import Stock from './stock';

export default function SetCard({ set }: { set: NailSet }) {
  return (
    <Link href={`/sets/${set.slug}`} className="group block">
      <div className="relative aspect-[3/4] overflow-hidden rounded-t-full rounded-b-2xl border-2 border-butter/60 group-hover:border-butter transition-colors">
        <Image
          src={set.imageUrl}
          alt={set.title}
          fill
          sizes="(min-width: 1024px) 320px, (min-width: 640px) 50vw, 100vw"
          className={`object-cover ${remaining(set) === 0 ? 'grayscale' : ''}`}
        />
      </div>
      <div className="mt-3 flex items-baseline justify-between gap-3">
        <h2 className="font-display text-2xl">{set.title}</h2>
        <p>${set.price}</p>
      </div>
      <Stock set={set} />
    </Link>
  );
}
