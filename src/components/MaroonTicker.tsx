"use client";

import { TICKER_ITEMS } from "@/data/catalog";

export default function MaroonTicker({ className = "" }: { className?: string }) {
  const repeated = [...TICKER_ITEMS, ...TICKER_ITEMS, ...TICKER_ITEMS];

  return (
    <div
      className={`w-full overflow-hidden bg-[#2E0710] border-y border-[#D4A64A]/25 py-2.5 select-none ${className}`}
    >
      <div className="animate-marquee flex items-center gap-7 whitespace-nowrap">
        {repeated.map((item, i) => (
          <div key={`${item.label}-${i}`} className="flex items-center gap-2.5 text-[12px] tracking-wide">
            <span className="text-[#D4A64A] text-[10px]">◆</span>
            <span className="font-bold tracking-[0.14em] text-[#E5C377] uppercase">
              {item.label}
            </span>
            <span className="text-[#F5EFE6]/85 font-normal">{item.text}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
