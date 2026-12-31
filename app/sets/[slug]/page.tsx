import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import PageShell from '../../../components/pageShell';
import Stock from '../../../components/stock';
import { mockSets, remaining } from '../../../data/mockSets';

export function generateStaticParams() {
  return mockSets.map((set) => ({ slug: set.slug }));
}

export default async function SetPage({ params }: PageProps<'/sets/[slug]'>) {
  const { slug } = await params;
  const set = mockSets.find((s) => s.slug === slug);
  if (!set) notFound();

  return (
    <PageShell wide title={set.title}>
      <div className="grid md:grid-cols-2 gap-10">
        <div className="relative aspect-[3/4] overflow-hidden rounded-2xl">
          <Image src={set.imageUrl} alt={set.title} fill preload sizes="(min-width: 768px) 450px, 100vw" className="object-cover" />
        </div>
        <div className="space-y-6">
          <p className="text-3xl">${set.price}</p>
          <Stock set={set} />
          <p className="text-neutral-100">{set.description}</p>
          <dl className="space-y-3">
            <div>
              <dt className="font-semibold">Shapes</dt>
              <dd>{set.availableShapes.join(', ')}</dd>
            </div>
            <div>
              <dt className="font-semibold">Lengths</dt>
              <dd>{set.availableLengths.join(', ')}</dd>
            </div>
          </dl>
          <button disabled className="w-full rounded-full border border-butter px-6 py-3 opacity-60">
            {remaining(set) === 0 ? 'Sold out' : 'Online checkout opens soon'}
          </button>
          <p>
            <Link href="/sizing" className="underline underline-offset-4">Find your size</Link>
          </p>
        </div>
      </div>
    </PageShell>
  );
}
