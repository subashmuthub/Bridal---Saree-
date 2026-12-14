"use client";

import { ArrowUpRight } from "lucide-react";
import Navbar from "./Navbar";
import MaroonTicker from "./MaroonTicker";

export default function HeroSection() {
  return (
    <section
      id="hero"
      className="relative flex min-h-[88vh] lg:min-h-[94vh] w-full flex-col justify-between overflow-hidden bg-[#1D0F0B]"
    >
      {/* Full-bleed showroom backdrop */}
      <img
        src="/images/hero-showroom.jpg"
        alt="NOOLAM Kanchipuram Silk Heritage Showroom with mannequins and silk-stacked teakwood shelves"
        className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center"
      />

      {/* Atmospheric heritage scrim for crisp contrast */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-black/70 via-black/30 to-black/15" />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#19080B]/85 via-transparent to-black/35" />

      {/* Glass pill navbar */}
      <Navbar />

      {/* Main editorial headline block */}
      <div className="relative z-20 mx-auto w-full max-w-[1320px] px-6 pb-10 pt-24 sm:px-10 lg:pb-14">
        <div className="max-w-[660px]">
          <div className="mb-5 inline-flex items-center gap-2.5 rounded-full border border-[#E5C377]/35 bg-[#2A1710]/70 px-4 py-1.5 backdrop-blur-sm">
            <span className="h-1.5 w-1.5 rounded-full bg-[#E5C377]" />
            <span className="text-[10px] sm:text-[11px] font-semibold tracking-[0.22em] text-[#F5EFE6] uppercase">
              Kanchipuram · Pure Zari · Handwoven Silk
            </span>
          </div>

          <h1 className="text-[44px] sm:text-[62px] lg:text-[76px] font-extrabold leading-[1.02] tracking-[-0.02em] text-white drop-shadow-[0_6px_28px_rgba(0,0,0,0.55)]">
            Woven for the Divine.
          </h1>

          <p className="mt-4 max-w-[540px] text-[15px] sm:text-[17px] leading-relaxed text-[#F5EFE6]/90 drop-shadow">
            NOOLAM brings the temple looms of Kanchipuram home: Kanjivaram silk in
            heritage colours, bordered in real zari and finished by hand.
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-3.5">
            <a
              href="#try-the-look"
              className="group inline-flex items-center gap-3 rounded-full bg-[#7A1224] py-2.5 pl-6 pr-2.5 text-[14px] font-semibold text-white shadow-[0_10px_28px_rgba(122,18,36,0.45)] transition hover:bg-[#93182E]"
            >
              <span>Try the Look</span>
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-white text-[#7A1224] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                <ArrowUpRight className="h-4 w-4" />
              </span>
            </a>

            <a
              href="#the-rack"
              className="group inline-flex items-center gap-3 rounded-full bg-[#FAF6EE] py-2.5 pl-6 pr-2.5 text-[14px] font-semibold text-[#141210] shadow-[0_10px_28px_rgba(0,0,0,0.3)] transition hover:bg-white"
            >
              <span>Browse the Rack</span>
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#F3E9D8] text-[#7A1224] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                <ArrowUpRight className="h-4 w-4" />
              </span>
            </a>
          </div>
        </div>
      </div>

      {/* Bottom maroon ticker strip */}
      <div className="relative z-20">
        <MaroonTicker />
      </div>
    </section>
  );
}
