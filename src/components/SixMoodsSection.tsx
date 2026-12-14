"use client";

import { SIX_MOODS } from "@/data/catalog";

export default function SixMoodsSection() {
  return (
    <section id="six-moods" className="w-full bg-white py-20 lg:py-24">
      <div className="mx-auto max-w-[1320px] px-6 sm:px-10">
        {/* Header Row */}
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <div className="mb-3 flex items-center gap-2.5">
              <span className="h-[1.5px] w-5 bg-[#C59B3E]" />
              <span className="text-[11px] font-semibold tracking-[0.22em] text-[#78716C] uppercase">
                The Noolam Archive
              </span>
            </div>
            <h2 className="text-[34px] sm:text-[46px] lg:text-[52px] font-extrabold leading-[1.08] tracking-[-0.025em] text-[#141210]">
              Six Moods.{" "}
              <span className="text-maroon-gold">Timeless Drapes</span>
            </h2>
          </div>

          <p className="max-w-[310px] text-[13.5px] leading-relaxed text-[#57534E] md:text-right">
            Woven by hand, worn for a lifetime. Six silk stories, from quiet
            mornings to festive evenings.
          </p>
        </div>

        {/* Six Gopuram Arch Windows */}
        <div className="mt-14 grid grid-cols-2 gap-x-5 gap-y-10 sm:grid-cols-3 lg:grid-cols-6 lg:gap-x-6">
          {SIX_MOODS.map((mood) => (
            <a
              key={mood.id}
              href={mood.filterTarget}
              className="group flex flex-col items-center text-center transition-all duration-500 hover:-translate-y-2.5"
            >
              {/* Finial + Gopuram Arch SVG frame */}
              <div className="relative w-full max-w-[188px] transition-all duration-500 group-hover:drop-shadow-[0_18px_32px_rgba(197,155,62,0.34)]">
                {/* Finial Kalasam on top */}
                <div className="flex justify-center -mb-[3px] relative z-10">
                  <svg
                    width="18"
                    height="24"
                    viewBox="0 0 18 24"
                    fill="none"
                    className="text-[#C59B3E] transition-transform duration-500 group-hover:scale-110"
                  >
                    <circle cx="9" cy="4" r="1.4" fill="currentColor" />
                    <path d="M9 5.5V9" stroke="currentColor" strokeWidth="1.2" />
                    <ellipse cx="9" cy="11.5" rx="2.6" ry="2.2" fill="currentColor" />
                    <path
                      d="M5.5 16.5C5.5 14.8 7 13.8 9 13.8C11 13.8 12.5 14.8 12.5 16.5H5.5Z"
                      fill="currentColor"
                    />
                    <rect x="4" y="18" width="10" height="2" rx="1" fill="currentColor" />
                  </svg>
                </div>

                {/* Arch Window Container */}
                <div className="relative aspect-[3/4.6] w-full">
                  {/* Clipped image inside SVG gopuram silhouette */}
                  <svg
                    viewBox="0 0 200 310"
                    className="h-full w-full overflow-visible"
                    aria-label={mood.label}
                  >
                    <defs>
                      <clipPath id={`arch-clip-${mood.id}`}>
                        <path d="M 100 6 C 85 26 54 44 26 62 L 26 94 L 8 94 L 8 302 L 192 302 L 192 94 L 174 94 L 174 62 C 146 44 115 26 100 6 Z" />
                      </clipPath>
                      <linearGradient id={`gold-stroke-${mood.id}`} x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#E3C16F" />
                        <stop offset="50%" stopColor="#B8862D" />
                        <stop offset="100%" stopColor="#E3C16F" />
                      </linearGradient>
                    </defs>

                    <image
                      href={mood.image}
                      x="4"
                      y="4"
                      width="192"
                      height="300"
                      preserveAspectRatio="xMidYMid slice"
                      clipPath={`url(#arch-clip-${mood.id})`}
                      className="transition-transform duration-700 origin-center group-hover:scale-[1.04]"
                    />

                    {/* Subtle inner golden sheen on hover */}
                    <path
                      d="M 100 6 C 85 26 54 44 26 62 L 26 94 L 8 94 L 8 302 L 192 302 L 192 94 L 174 94 L 174 62 C 146 44 115 26 100 6 Z"
                      fill="none"
                      stroke={`url(#gold-stroke-${mood.id})`}
                      strokeWidth="2.4"
                    />
                  </svg>
                </div>
              </div>

              <span className="mt-4 text-[11px] font-semibold tracking-[0.2em] text-[#292524] uppercase transition-colors group-hover:text-[#7A1224]">
                {mood.label}
              </span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
