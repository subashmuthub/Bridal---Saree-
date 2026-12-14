"use client";

import React, { useState } from "react";
import { Heart, Plus } from "lucide-react";
import { PICK_A_SILK_CARDS, SilkCardItem, formatINR } from "@/data/catalog";
import { useStore } from "@/context/StoreContext";

function SilkCard({
  card,
  index,
  total,
}: {
  card: SilkCardItem;
  index: number;
  total: number;
}) {
  const { addToBag, toggleWishlist, isWishlisted, showToast } = useStore();
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });
  const [pressed, setPressed] = useState(false);

  const mid = (total - 1) / 2;
  const offset = index - mid;
  const baseRotate = offset * 3.2;
  const baseTranslateY = Math.pow(Math.abs(offset), 1.65) * 7;

  const liked = isWishlisted(card.id);
  const isDarkText = card.titleColor === "#141210";

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ rx: -y * 14, ry: x * 16 });
  };

  const handleMouseLeave = () => {
    setTilt({ rx: 0, ry: 0 });
    setPressed(false);
  };

  return (
    <div
      style={{
        transform: `translateY(${baseTranslateY}px) rotate(${baseRotate}deg)`,
      }}
      className="relative shrink-0 transition-transform duration-300 ease-out hover:z-30"
    >
      <div
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        onMouseDown={() => setPressed(true)}
        onMouseUp={() => setPressed(false)}
        onClick={() => showToast(`${card.fullName} — ${card.subtitle}`)}
        style={{
          backgroundColor: card.bgColor,
          transform: `perspective(900px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg) scale(${
            pressed ? 0.96 : tilt.rx !== 0 || tilt.ry !== 0 ? 1.035 : 1
          })`,
        }}
        className="group relative h-[390px] w-[238px] sm:h-[430px] sm:w-[260px] overflow-hidden rounded-[22px] p-4 shadow-[0_22px_45px_rgba(0,0,0,0.16)] transition-transform duration-200 ease-out select-none cursor-pointer"
      >
        {/* Subtle inner stitched frame */}
        <div className="pointer-events-none absolute inset-2.5 rounded-[16px] border border-dashed border-white/25" />

        {/* Huge condensed title BEHIND model */}
        <div
          style={{ color: card.titleColor }}
          className="pointer-events-none relative z-10 mt-3 text-center font-condensed text-[54px] sm:text-[62px] leading-[0.86] tracking-[-0.02em] uppercase"
        >
          <div>{card.titleLine1}</div>
          <div>{card.titleLine2}</div>
        </div>

        {/* Heart button top right */}
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            toggleWishlist(card.id, card.fullName);
          }}
          aria-label={`Wishlist ${card.fullName}`}
          className="absolute top-3.5 right-3.5 z-30 flex h-9 w-9 items-center justify-center rounded-full bg-white text-[#141210] shadow-md transition-transform hover:scale-110 cursor-pointer"
        >
          <Heart
            className={`h-4 w-4 ${liked ? "fill-[#7A1224] text-[#7A1224]" : "text-[#44403C]"}`}
          />
        </button>

        {/* Model standing IN FRONT of the title */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 z-20 flex h-[80%] items-end justify-center">
          <img
            src={card.image}
            alt={card.fullName}
            draggable={false}
            className="h-full w-auto object-contain object-bottom drop-shadow-[0_14px_22px_rgba(0,0,0,0.34)] transition-transform duration-300 group-hover:scale-[1.03]"
          />
        </div>

        {/* Bottom gradient legibility scrim */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-24 bg-gradient-to-t from-black/45 via-black/10 to-transparent" />

        {/* Price at bottom left */}
        <span
          className={`absolute bottom-4 left-5 z-30 text-[15px] font-bold tracking-tight ${
            isDarkText ? "text-white drop-shadow-[0_1px_3px_rgba(0,0,0,0.75)]" : "text-white"
          }`}
        >
          {formatINR(card.price)}
        </span>

        {/* Round black + button at bottom right */}
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            addToBag({
              id: card.id,
              name: card.fullName,
              category: "NOOLAM · PICK A SILK",
              price: card.price,
              image: card.image,
            });
          }}
          aria-label={`Add ${card.fullName} to bag`}
          className="absolute bottom-3.5 right-3.5 z-30 flex h-11 w-11 items-center justify-center rounded-full border-2 border-white/85 bg-[#111111] text-white shadow-lg transition-transform hover:scale-110 active:scale-95 cursor-pointer"
        >
          <Plus className="h-4.5 w-4.5" />
        </button>
      </div>
    </div>
  );
}

export default function PickASilkSection() {
  return (
    <section
      id="pick-a-silk"
      className="w-full overflow-hidden bg-white py-20 lg:py-24 border-t border-[#F0EAE1]"
    >
      <div className="mx-auto max-w-[1440px] px-6 sm:px-10">
        {/* Header Row */}
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <h2 className="text-[38px] sm:text-[50px] font-extrabold leading-[1.05] tracking-[-0.025em] text-[#141210]">
            Pick a <span className="text-[#7A1224]">Silk</span>
          </h2>

          <p className="max-w-[330px] text-[13.5px] leading-relaxed text-[#57534E] sm:text-right">
            Tilt a card, press it, poke the silk. Hit{" "}
            <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-[#111111] text-[11px] font-bold text-white align-middle mx-0.5">
              +
            </span>{" "}
            to drop a saree into your bag.
          </p>
        </div>
      </div>

      {/* Fanned Arc Carousel */}
      <div className="no-scrollbar mt-12 flex items-center justify-start xl:justify-center gap-3 sm:gap-4 overflow-x-auto px-8 pb-16 pt-6">
        {PICK_A_SILK_CARDS.map((card, index) => (
          <SilkCard
            key={card.id}
            card={card}
            index={index}
            total={PICK_A_SILK_CARDS.length}
          />
        ))}
      </div>
    </section>
  );
}
