"use client";

import { useState } from "react";
import Link from "next/link";

const navLinks = [
  { label: "Home", href: "/" },
  { label: "Shop", href: "/shop" },
  { label: "Sizing", href: "/sizing" },
  { label: "Portfolio", href: "/gallery" },
  { label: "About", href: "/about" },
  { label: "FAQ", href: "/faq" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      {/* Top Minimal Header Bar */}
      <header className="sticky top-0 z-40 border-b border-white/15 bg-neutral-950/60 backdrop-blur-md">
        <div className="w-full px-6 sm:px-10 h-20 grid grid-cols-3 items-center">
          {/* Left: Hamburger Menu Trigger */}
          <div className="justify-self-start">
            <button
              onClick={() => setIsOpen(true)}
              aria-label="Open menu"
              className="flex flex-col gap-1.5 py-2 group cursor-pointer"
            >
              <span className="w-6 h-px bg-current transition-transform group-hover:translate-x-0.5" />
              <span className="w-6 h-px bg-current" />
              <span className="w-4 h-px bg-current transition-all group-hover:w-6" />
            </button>
          </div>

          {/* Center: Brand Title in Classy Brune */}
          <Link
            href="/"
            className="justify-self-center font-display text-2xl sm:text-3xl tracking-widest text-center whitespace-nowrap"
          >
            Shannon Eileen
          </Link>

          {/* Right: Cart / Bag Count Placeholder (Ready for Shopify later) */}
          <div className="justify-self-end">
            <button
              aria-label="Shopping bag"
              className="text-xs tracking-widest border border-white/25 px-3 py-1.5 hover:bg-white/10 transition cursor-pointer"
            >
              Bag (0)
            </button>
          </div>
        </div>
      </header>

      {/* Invisible click area: closes the menu when you click outside it */}
      {isOpen && (
        <div onClick={() => setIsOpen(false)} className="fixed inset-0 z-40" />
      )}

      {/* Slide-Out Left Menu Drawer */}
      <aside
        inert={!isOpen}
        className={`fixed top-0 left-0 z-50 h-full w-72 sm:w-80 bg-neutral-950/60 backdrop-blur-md border-r border-white/15 p-8 flex flex-col justify-between transition-transform duration-300 ease-in-out ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div>
          <div className="flex items-center justify-between pb-6 border-b border-white/15">
            <span className="font-display text-3xl tracking-widest">Menu</span>
            <button
              onClick={() => setIsOpen(false)}
              aria-label="Close menu"
              className="text-sm uppercase tracking-widest text-neutral-300 hover:text-white cursor-pointer"
            >
              Close ✕
            </button>
          </div>

          <nav className="mt-8 flex flex-col gap-5">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className="font-sans text-sm uppercase tracking-[0.25em] text-white hover:text-butter transition-colors"
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </div>

        <div className="pt-6 border-t border-white/15 text-xs text-neutral-400 space-y-2">
          <p className="uppercase tracking-widest text-neutral-300">
            Handcrafted Press-Ons
          </p>
          <p>Limited drops &amp; bespoke luxury nail art.</p>
        </div>
      </aside>
    </>
  );
}
