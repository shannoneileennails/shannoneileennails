import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import Stock from "../../../components/stock";
import { mockSets, remaining } from "../../../data/mockSets";
import { assetPath } from "../../../data/assetPath";

export function generateStaticParams() {
  return mockSets.map((set) => ({ slug: set.slug }));
}

export default async function SetPage({ params }: PageProps<"/sets/[slug]">) {
  const { slug } = await params;
  const set = mockSets.find((s) => s.slug === slug);
  if (!set) notFound();

  return (
    <main className="flex-1 w-full max-w-6xl mx-auto px-4 sm:px-8 py-12 sm:py-16">
      <div className="bg-trench/95 backdrop-blur-md border border-butter/20 p-6 sm:p-12 lg:p-16">
        <div className="grid md:grid-cols-12 gap-10 lg:gap-16 items-start">
          {/* Left: Large Art Frame */}
          <div className="md:col-span-7 relative aspect-[4/5] overflow-hidden border border-butter/25 bg-deep/20">
            <Image
              src={assetPath(set.imageUrl)}
              alt={set.title}
              fill
              priority
              sizes="(min-width: 768px) 55vw, 100vw"
              className="object-cover"
            />
          </div>

          {/* Right: Editorial Spec Sheet */}
          <div className="md:col-span-5 md:sticky md:top-12 space-y-8">
            <div className="border-b border-butter/20 pb-6">
              <p className="text-xs uppercase tracking-[0.25em] text-butter/70 mb-2">
                Hand-Painted Set
              </p>
              <h1 className="font-display text-4xl sm:text-5xl text-butter leading-tight">
                {set.title}
              </h1>
              <div className="mt-4 flex items-center justify-between">
                <p className="text-2xl font-light text-white">${set.price}</p>
                <Stock set={set} />
              </div>
            </div>

            <p className="text-sm sm:text-base text-white/80 font-light leading-relaxed">
              {set.description}
            </p>

            <dl className="border-t border-butter/20 divide-y divide-butter/15 text-sm">
              <div className="py-3.5 flex justify-between gap-4">
                <dt className="uppercase tracking-[0.15em] text-xs text-butter/70">
                  Available Shapes
                </dt>
                <dd className="text-right text-white/90">
                  {set.availableShapes.join(" · ")}
                </dd>
              </div>
              <div className="py-3.5 flex justify-between gap-4">
                <dt className="uppercase tracking-[0.15em] text-xs text-butter/70">
                  Available Lengths
                </dt>
                <dd className="text-right text-white/90">
                  {set.availableLengths.join(" · ")}
                </dd>
              </div>
            </dl>

            <div className="pt-2 space-y-4">
              <button
                disabled
                className="w-full border border-butter/50 bg-butter/10 text-butter uppercase tracking-[0.2em] text-xs py-4 px-6 opacity-70 cursor-not-allowed"
              >
                {remaining(set) === 0
                  ? "Sold Out"
                  : "Online Checkout Opens Soon"}
              </button>
              <p className="text-center">
                <Link
                  href="/sizing"
                  className="text-xs uppercase tracking-[0.2em] text-butter/80 hover:text-butter border-b border-butter/40 pb-1 transition-colors"
                >
                  How to Measure Your Nails
                </Link>
              </p>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
