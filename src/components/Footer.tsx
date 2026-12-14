"use client";

import MaroonTicker from "./MaroonTicker";

export default function Footer() {
  return (
    <footer className="w-full bg-[#24050B] text-[#FAF5EB]">
      <MaroonTicker />

      <div className="mx-auto flex max-w-[1320px] flex-col items-center justify-between gap-8 px-6 py-12 sm:flex-row sm:px-10">
        <div>
          <p className="font-serif-brand text-[24px] font-semibold tracking-[0.28em] text-[#FAF5EB]">
            NOOLAM
          </p>
          <p className="mt-1 text-[10px] tracking-[0.26em] text-[#E5C377] uppercase">
            Kanchipuram Silk · Pure Zari · Handwoven
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-6 text-[12.5px] text-[#F5EFE6]/75">
          <a href="#six-moods" className="hover:text-[#E5C377] transition-colors">
            The Archive
          </a>
          <a href="#try-the-look" className="hover:text-[#E5C377] transition-colors">
            Try the Look
          </a>
          <a href="#pick-a-silk" className="hover:text-[#E5C377] transition-colors">
            Pick a Silk
          </a>
          <a href="#the-rack" className="hover:text-[#E5C377] transition-colors">
            The Rack
          </a>
          <a href="#muse-film" className="hover:text-[#E5C377] transition-colors">
            Muse Film
          </a>
          <a href="#bridal" className="hover:text-[#E5C377] transition-colors">
            Bridal
          </a>
        </div>

        <p className="text-[11px] text-[#F5EFE6]/55">
          © {new Date().getFullYear()} NOOLAM Heritage Silks
        </p>
      </div>
    </footer>
  );
}
