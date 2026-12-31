import type { Metadata } from "next";
import Link from "next/link";
import PageShell from "../../components/pageShell";
import { about } from "../../data/content";

export const metadata: Metadata = { title: "About | Shannon Eileen" };

export default function AboutPage() {
  const [lead, ...rest] = about;

  return (
    <PageShell
      title="The Studio"
      intro="Wearable miniature art, painted by hand in small batches."
    >
      <div className="max-w-xl mx-auto space-y-8">
        {lead && (
          <p className="font-display text-2xl sm:text-3xl text-butter/95 leading-snug text-center">
            {lead}
          </p>
        )}

        <div className="w-12 h-px bg-butter/30 mx-auto" />

        <div className="space-y-5 text-sm sm:text-base text-white/80 font-light leading-relaxed">
          {rest.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>

        <div className="pt-6 text-center space-y-6">
          <p className="font-display text-2xl text-butter">— Shannon Eileen</p>
          <div>
            <Link
              href="/gallery"
              className="inline-block border border-butter/60 text-butter uppercase tracking-[0.2em] text-xs px-8 py-4 hover:bg-butter hover:text-trench transition-colors duration-300"
            >
              Explore the Archive
            </Link>
          </div>
        </div>
      </div>
    </PageShell>
  );
}
