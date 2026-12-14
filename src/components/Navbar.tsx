"use client";

import { ArrowRight, Heart, ShoppingBag } from "lucide-react";
import { useStore } from "@/context/StoreContext";

const NAV_LINKS = [
  { label: "Home", href: "#hero", active: true },
  { label: "Try the Look", href: "#try-the-look" },
  { label: "Pick a Silk", href: "#pick-a-silk" },
  { label: "The Rack", href: "#the-rack" },
  { label: "The Muse", href: "#muse-film" },
  { label: "Bridal", href: "#bridal" },
  { label: "The Weave", href: "#six-moods" },
];

export default function Navbar() {
  const { bagCount, wishlist, setBagOpen, setWishlistOpen, setStoreModalOpen } = useStore();

  return (
    <header className="relative z-30 w-full px-4 pt-4 sm:px-6 sm:pt-5">
      <nav
        aria-label="Primary Navigation"
        className="mx-auto flex max-w-[1220px] items-center justify-between gap-3 rounded-full border border-[#E5C377]/40 bg-[#3B2118]/70 px-4 py-2 backdrop-blur-md shadow-[0_14px_40px_rgba(0,0,0,0.45)] sm:px-6"
      >
        {/* Brand Logo */}
        <a href="#hero" className="flex flex-col items-center leading-none group shrink-0">
          <svg
            width="22"
            height="12"
            viewBox="0 0 28 14"
            fill="none"
            className="mb-0.5 text-[#E5C377] transition-transform duration-300 group-hover:scale-110"
          >
            <path
              d="M14 1C15.5 4 17 6.5 14 9.5C11 6.5 12.5 4 14 1Z"
              stroke="currentColor"
              strokeWidth="1.2"
            />
            <path
              d="M14 9.5C17 7 21 7.5 23 11C19 11.5 16 11 14 9.5Z"
              stroke="currentColor"
              strokeWidth="1.1"
            />
            <path
              d="M14 9.5C11 7 7 7.5 5 11C9 11.5 12 11 14 9.5Z"
              stroke="currentColor"
              strokeWidth="1.1"
            />
            <path d="M3 12.5H25" stroke="currentColor" strokeWidth="1" strokeLinecap="round" />
          </svg>
          <span className="font-serif-brand text-[16px] font-semibold tracking-[0.24em] text-[#FAF5EB]">
            NOOLAM
          </span>
          <span className="text-[7px] tracking-[0.28em] text-[#E5C377]/90 uppercase mt-0.5">
            Kanchipuram Silk
          </span>
        </a>

        {/* Navigation Links */}
        <div className="hidden lg:flex items-center gap-1 xl:gap-2">
          {NAV_LINKS.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className={
                link.active
                  ? "rounded-full bg-gradient-to-r from-[#E3BE6D] to-[#C2913A] px-4 py-1.5 text-[13px] font-semibold text-[#23140A] shadow-sm transition-transform hover:scale-[1.03]"
                  : "rounded-full px-3.5 py-1.5 text-[13px] font-medium text-[#F5EFE6]/85 transition-colors hover:bg-white/10 hover:text-white"
              }
            >
              {link.label}
            </a>
          ))}
        </div>

        {/* Right Utility Actions */}
        <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
          <button
            type="button"
            onClick={() => setWishlistOpen(true)}
            aria-label="Open Wishlist"
            className="relative flex h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-white/5 text-[#FAF5EB] transition hover:border-[#E5C377]/60 hover:bg-white/15 cursor-pointer"
          >
            <Heart className="h-4 w-4" />
            {wishlist.length > 0 && (
              <span className="absolute -top-1 -right-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-[#E5C377] px-1 text-[10px] font-bold text-[#23140A]">
                {wishlist.length}
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={() => setBagOpen(true)}
            aria-label="Open Shopping Bag"
            className="relative flex h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-white/5 text-[#FAF5EB] transition hover:border-[#E5C377]/60 hover:bg-white/15 cursor-pointer"
          >
            <ShoppingBag className="h-4 w-4" />
            {bagCount > 0 && (
              <span className="absolute -top-1 -right-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-[#7A1224] px-1 text-[10px] font-bold text-white ring-1 ring-[#E5C377]">
                {bagCount}
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={() => setStoreModalOpen(true)}
            className="flex items-center gap-2 rounded-full border border-[#E5C377]/35 bg-[#7A1224] py-1.5 pl-4 pr-1.5 text-[12px] sm:text-[13px] font-semibold text-white shadow-md transition hover:bg-[#92172C] cursor-pointer"
          >
            <span>Visit the Store</span>
            <span className="flex h-6 w-6 items-center justify-center rounded-full bg-white text-[#7A1224]">
              <ArrowRight className="h-3.5 w-3.5" />
            </span>
          </button>
        </div>
      </nav>
    </header>
  );
}
