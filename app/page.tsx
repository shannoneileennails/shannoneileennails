import Link from "next/link";
import Image from "next/image";
import { mockSets, remaining } from "../data/mockSets";
import SetCard from "../components/setCard";

// Five nails, thumb to pinky. Heights and tilts follow the arc of fingertips.
const hand = [
  {
    label: "About",
    href: "/about",
    fill: "bg-trench text-butter",
    pose: "lg:translate-y-24 lg:-rotate-12",
    photo: null,
  },
  {
    label: "Portfolio",
    href: "/gallery",
    fill: "text-butter",
    pose: "lg:translate-y-6 lg:-rotate-6",
    photo: "/product/cherry-ice.jpeg",
  },
  {
    label: "Shop",
    href: "/shop",
    fill: "text-butter",
    pose: "",
    photo: "/product/pinstripe-blob.jpeg",
  },
  {
    label: "Sizing",
    href: "/sizing",
    fill: "bg-butter text-deep",
    pose: "lg:translate-y-6 lg:rotate-6",
    photo: null,
  },
  {
    label: "FAQ",
    href: "/faq",
    fill: "bg-deep text-butter",
    pose: "lg:translate-y-20 lg:rotate-12",
    photo: null,
  },
];

export default function HomePage() {
  const available = mockSets.filter((set) => remaining(set) > 0);

  return (
    <main className="flex-1 overflow-x-clip">
      <section className="min-h-[70vh] flex flex-col items-center justify-center px-6 py-24 text-center">
        <p className="text-xs uppercase tracking-[0.3em] text-butter/80 mb-4">
          Handcrafted Press-On Nail Art
        </p>
        <h1 className="font-display text-5xl sm:text-7xl lg:text-8xl leading-none text-butter">
          Shannon Eileen Nails
        </h1>
        <p className="mt-6 max-w-md text-sm sm:text-base text-white/85 font-light leading-relaxed">
          Small-batch, wearable miniature art designed and painted by hand.
        </p>
        <div className="mt-10 flex flex-wrap justify-center gap-6">
          <Link
            href="/shop"
            className="border border-butter/70 bg-trench/60 backdrop-blur-sm text-butter uppercase tracking-[0.2em] text-xs px-8 py-4 hover:bg-butter hover:text-trench transition-colors duration-300"
          >
            Shop Available Sets
          </Link>
          <Link
            href="/gallery"
            className="border border-butter/70 bg-trench/60 backdrop-blur-sm text-butter uppercase tracking-[0.2em] text-xs px-8 py-4 hover:bg-butter hover:text-trench transition-colors duration-300"
          >
            View Portfolio
          </Link>
        </div>
      </section>

      <section className="bg-trench border-t border-butter/20 px-6 py-24 sm:py-32">
        <div className="max-w-5xl mx-auto">
          <header className="text-center mb-16 space-y-3">
            <p className="text-xs uppercase tracking-[0.3em] text-butter/60">
              Limited Batch
            </p>
            <h2 className="font-display text-4xl sm:text-5xl text-butter tracking-wide">
              {available.length ? "In the Shop Now" : "This Drop is Sold Out"}
            </h2>
          </header>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-10 lg:gap-12 justify-items-center">
            {available.slice(0, 3).map((set) => (
              <div key={set.id} className="w-full max-w-[20rem]">
                <SetCard set={set} />
              </div>
            ))}
          </div>

          <div className="text-center mt-16">
            <Link
              href="/shop"
              className="inline-block border border-butter/60 text-butter uppercase tracking-[0.25em] text-xs px-10 py-4 hover:bg-butter hover:text-trench transition-colors duration-300"
            >
              Explore Full Collection
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
