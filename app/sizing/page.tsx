import type { Metadata } from "next";
import Link from "next/link";
import PageShell from "../../components/pageShell";

export const metadata: Metadata = { title: "Sizing Guide | Shannon Eileen" };

const steps = [
  {
    title: "Prep Your Natural Nails",
    detail:
      "Measure on bare nails without old polish or builder gel, which can add extra width. Press a strip of clear scotch tape or masking tape flat across the widest part of your nail bed, making sure it dips cleanly into both sidewalls.",
  },
  {
    title: "Mark the Sidewalls",
    detail:
      "Use a fine-tip pen to mark the exact left and right edges where your natural nail meets the skin. Avoid pressing the skin down—mark where the nail plate naturally ends.",
  },
  {
    title: "Measure in Millimeters",
    detail:
      "Peel the tape off, lay it flat against a hard surface, and measure the distance between the two pen marks in millimeters using a standard metric ruler.",
  },
  {
    title: "Record All Ten Fingers",
    detail:
      "Repeat for every finger on both your left and right hands, moving from thumb to pinky. Dominant hands are often slightly wider, so measuring all ten ensures every nail sits flush.",
  },
];

const sizeChart = [
  { size: "0", mm: "18 mm" },
  { size: "1", mm: "17 mm" },
  { size: "2", mm: "16 mm" },
  { size: "3", mm: "15 mm" },
  { size: "4", mm: "13–14 mm" },
  { size: "5", mm: "12 mm" },
  { size: "6", mm: "11 mm" },
  { size: "7", mm: "10 mm" },
  { size: "8", mm: "9 mm" },
  { size: "9", mm: "8 mm" },
];

export default function SizingPage() {
  return (
    <PageShell
      title="Sizing Guide"
      intro="A flush, comfortable fit starts with ten quick millimeter measurements at home."
    >
      <div className="max-w-xl mx-auto space-y-16">
        {/* Step-by-Step Instructions */}
        <section aria-labelledby="measure-heading">
          <h2
            id="measure-heading"
            className="text-s uppercase tracking-[0.25em] text-butter/70 mb-8 text-center"
          >
            The Tape &amp; Ruler Method
          </h2>
          <ol className="divide-y divide-butter/15 border-y border-butter/15">
            {steps.map((step, i) => (
              <li key={step.title} className="py-7 flex gap-6 items-start">
                <span className="font-mono text-xl text-butter/50 pt-1">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div className="space-y-2">
                  <h3 className="font-light text-xl text-butter tracking-wide uppercase">
                    {step.title}
                  </h3>
                  <p className="text-sm sm:text-base text-white/80 font-light leading-relaxed">
                    {step.detail}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        {/* Fit Tips */}
        <section aria-labelledby="tips-heading" className="space-y-4">
          <h2
            id="tips-heading"
            className="text-s uppercase tracking-[0.25em] text-butter/70"
          >
            Helpful Notes
          </h2>
          <ul className="space-y-3 text-sm sm:text-base text-white/75 font-light leading-relaxed">
            <li className="flex gap-3">
              <span className="text-butter/60">—</span>
              <span>
                <strong className="font-normal text-white">
                  Between sizes?
                </strong>{" "}
                Always size up. You can gently file the sidewalls down for a
                custom fit, whereas a tip that is too narrow will pop off early.
              </span>
            </li>
            <li className="flex gap-3">
              <span className="text-butter/60">—</span>
              <span>
                <strong className="font-normal text-white">
                  Flatter nail beds:
                </strong>{" "}
                If your natural nails have a flatter C-curve, consider sizing up
                by half a size so the tip doesn&apos;t pinch.
              </span>
            </li>
          </ul>
        </section>

        {/* Reference Size Chart */}
        <section aria-labelledby="chart-heading" className="space-y-6">
          <div className="text-center space-y-2">
            <h2
              id="chart-heading"
              className="text-xs uppercase tracking-[0.25em] text-butter/70"
            >
              Millimeter Reference Chart
            </h2>
            <p className="text-xs text-white/60 font-light">
              Include your ten numbers (e.g., L: 2, 5, 4, 6, 9 / R: 2, 5, 4, 6,
              8) in your order notes.
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-5 border-t border-l border-butter/20 text-center">
            {sizeChart.map(({ size, mm }) => (
              <div
                key={size}
                className="border-r border-b border-butter/20 py-4 px-2 space-y-1"
              >
                <span className="block text-[11px] uppercase tracking-[0.2em] text-butter/60">
                  Size {size}
                </span>
                <span className="block font-light text-xl text-butter">
                  {mm}
                </span>
              </div>
            ))}
          </div>
        </section>

        {/* Quiet CTA */}
        <div className="pt-4 text-center">
          <Link
            href="/shop"
            className="inline-block border border-butter/60 text-butter uppercase tracking-[0.2em] text-xs px-8 py-4 hover:bg-butter hover:text-trench transition-colors duration-300"
          >
            Browse Available Sets
          </Link>
        </div>
      </div>
    </PageShell>
  );
}
