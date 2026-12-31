import type { Metadata } from "next";
import Image from "next/image";
import PageShell from "../../components/pageShell";
import { portfolio } from "../../data/portfolio";
import { assetPath } from "../../data/assetPath";

export const metadata: Metadata = { title: "Portfolio | Shannon Eileen" };

export default function GalleryPage() {
  return (
    <PageShell
      wide
      title="Archive & Portfolio"
      intro="Selected custom commissions, 1-of-1 freestyles, and past drops."
    >
      <ul className="grid sm:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-16">
        {portfolio.map((piece, i) => (
          <li
            key={piece.imageUrl}
            className={i % 3 === 1 ? "lg:translate-y-12" : ""}
          >
            <figure className="group">
              <div className="relative aspect-[4/5] overflow-hidden border border-butter/25 bg-deep/30">
                <Image
                  src={assetPath(piece.imageUrl)}
                  alt={piece.alt}
                  fill
                  sizes="(min-width: 1024px) 340px, (min-width: 640px) 50vw, 100vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
              </div>
              <figcaption className="mt-4 flex items-baseline justify-between border-b border-butter/15 pb-2">
                <span className="font-display text-xl text-butter tracking-wide">
                  {piece.title}
                </span>
                <span className="font-mono text-xs text-butter/50">
                  {String(i + 1).padStart(2, "0")}
                </span>
              </figcaption>
            </figure>
          </li>
        ))}
      </ul>
    </PageShell>
  );
}
