import { NailSet, remaining } from '../data/mockSets';

/** One little nail per set in the drop: filled = still available. */
export default function Stock({ set }: { set: NailSet }) {
  const left = remaining(set);
  const label = left === 0 ? 'Sold out' : set.quantity === 1 ? '1 of 1' : `${left} of ${set.quantity} left`;

  return (
    <div className="flex flex-wrap items-center gap-2">
      {set.quantity <= 10 && (
        <span aria-hidden="true" className="flex gap-1">
          {Array.from({ length: set.quantity }, (_, i) => (
            <span key={i} className={`nail block w-2.5 h-4 border border-butter ${i < left ? 'bg-butter' : ''}`} />
          ))}
        </span>
      )}
      <span className="text-sm">{label}</span>
    </div>
  );
}
