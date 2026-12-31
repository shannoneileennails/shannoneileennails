import type { Metadata } from "next";
import PageShell from "../../components/pageShell";
import { faqs } from "../../data/content";

export const metadata: Metadata = { title: "FAQ | Shannon Eileen" };

export default function FaqPage() {
  return (
    <PageShell
      title="Client Care & FAQ"
      intro="Everything to know about custom sizing, application, and shipping."
    >
      <div className="divide-y divide-butter/20 border-y border-butter/20">
        {faqs.map(({ q, a }, i) => (
          <details key={q} className="group py-6">
            <summary className="flex items-center justify-between gap-6 cursor-pointer list-none">
              <div className="flex items-baseline gap-4">
                <span className="font-mono text-xs text-butter/50">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="text-base sm:text-lg font-normal text-butter group-hover:text-white transition-colors">
                  {q}
                </span>
              </div>
              <span
                aria-hidden="true"
                className="text-butter/80 text-xl font-light transition-transform duration-300 group-open:rotate-45"
              >
                +
              </span>
            </summary>
            <p className="mt-4 pl-8 pr-4 text-sm sm:text-base text-white/75 font-light leading-relaxed">
              {a}
            </p>
          </details>
        ))}
      </div>
    </PageShell>
  );
}
