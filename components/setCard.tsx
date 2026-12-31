import Link from "next/link";
import Image from "next/image";
import { NailSet, remaining } from "../data/mockSets";
import { assetPath } from "../data/assetPath";

export default function SetCard({ set }: { set: NailSet }) {
  const left = remaining(set);

  return (
    <Link href={`/sets/${set.slug}`} className="group block">
      <article className="space-y-4">
        {/* Inset Museum Mat Frame */}
        <div className="border border-butter/30 bg-deep/15 p-2.5 transition-colors duration-500 group-hover:border-butter/80">
          <div className="relative aspect-[3/4] overflow-hidden border border-butter/15">
            <Image
              src={assetPath(set.imageUrl)}
              alt={set.title}
              fill
              sizes="(min-width: 1024px) 320px, (min-width: 640px) 50vw, 100vw"
              className={`object-cover transition-transform duration-700 ease-out group-hover:scale-105 ${
                left === 0 ? "grayscale opacity-75" : ""
              }`}
            />

            {left === 0 && (
              <div className="absolute inset-0 bg-trench/60 flex items-center justify-center">
                <span className="border border-butter/50 bg-trench/90 px-4 py-1.5 text-[11px] uppercase tracking-[0.25em] text-butter">
                  Sold Out
                </span>
              </div>
            )}
          </div>
        </div>

        {/* Title, Price & Edition Row */}
        <div className="pt-1 space-y-2.5">
          <div className="flex items-baseline justify-between gap-3 border-b border-butter/15 pb-2.5">
            <h2 className="font-light text-xl text-butter tracking-wide group-hover:text-white transition-colors">
              {set.title}
            </h2>
            <p className="text-base font-light text-white/90">${set.price}</p>
          </div>

          <div className="flex items-center justify-between text-[11px] uppercase tracking-[0.2em] text-butter/65">
            <span>
              {left === 0
                ? "Archived"
                : left === 1
                  ? "1 of 1 Edition"
                  : `${left} Available`}
            </span>
            <span className="text-butter/40 group-hover:text-butter group-hover:translate-x-1 transition-all duration-300">
              View &rarr;
            </span>
          </div>
        </div>
      </article>
    </Link>
  );
}
