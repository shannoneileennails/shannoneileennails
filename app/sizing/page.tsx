import type { Metadata } from 'next';
import PageShell from '../../components/pageShell';
import SizeForm from './sizeForm';

export const metadata: Metadata = { title: 'Sizing | Shannon Eileen' };

const steps = [
  'Press a strip of clear tape across the widest part of your nail.',
  'Mark the left and right edges of the nail on the tape.',
  'Peel it off, lay it flat on a ruler and measure between the marks in millimeters.',
  'Repeat for all ten nails. Left and right hands are often different.',
];

export default function SizingPage() {
  return (
    <PageShell title="Find your fit" intro="Ten quick measurements, so your set sits right.">
      <ol className="list-decimal pl-5 space-y-2 mb-10">
        {steps.map((step) => (
          <li key={step}>{step}</li>
        ))}
      </ol>
      <SizeForm />
    </PageShell>
  );
}
