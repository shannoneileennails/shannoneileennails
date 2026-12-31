import type { Metadata } from 'next';
import PageShell from '../../components/pageShell';
import SetCard from '../../components/setCard';
import { mockSets } from '../../data/mockSets';

export const metadata: Metadata = { title: 'Shop | Shannon Eileen' };

export default function ShopPage() {
  return (
    <PageShell wide title="Current Collection" intro="Limited drops. When a set is claimed, it's gone.">
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {mockSets.map((set) => (
          <SetCard key={set.id} set={set} />
        ))}
      </div>
    </PageShell>
  );
}
