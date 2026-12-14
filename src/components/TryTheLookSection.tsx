"use client";

import React, { useState, useRef } from "react";
import { ArrowLeft, ArrowRight, Heart, Plus, ShoppingCart } from "lucide-react";
import { TRY_THE_LOOKS, formatINR } from "@/data/catalog";
import { useStore } from "@/context/StoreContext";

export default function TryTheLookSection() {
  // Default to Look 7 ("7 of 8 · Ivory Elephant") to match the reference showcase
  const [activeIndex, setActiveIndex] = useState(6);
  const dragStartX = useRef<number | null>(null);
  const wheelLock = useRef(false);

  const { addToBag, addMultipleToBag, toggleWishlist, isWishlisted } = useStore();

  const activeLook = TRY_THE_LOOKS[activeIndex];
  const rawTotal = activeLook.pieces.reduce((s, p) => s + p.price, 0);
  const discountedTotal = Math.round(rawTotal * 0.9);

  const goTo = (nextIdx: number) => {
    const len = TRY_THE_LOOKS.length;
    setActiveIndex(((nextIdx % len) + len) % len);
  };

  const handlePointerDown = (e: React.PointerEvent) => {
    dragStartX.current = e.clientX;
  };

  const handlePointerUp = (e: React.PointerEvent) => {
    if (dragStartX.current === null) return;
    const dx = e.clientX - dragStartX.current;
    dragStartX.current = null;
    if (Math.abs(dx) > 40) {
      goTo(dx < 0 ? activeIndex + 1 : activeIndex - 1);
    }
  };

  const handleWheel = (e: React.WheelEvent) => {
    if (Math.abs(e.deltaX) > 18 && !wheelLock.current) {
      wheelLock.current = true;
      goTo(e.deltaX > 0 ? activeIndex + 1 : activeIndex - 1);
      setTimeout(() => {
        wheelLock.current = false;
      }, 320);
    }
  };

  const handleAddFullLook = () => {
    addMultipleToBag(
      activeLook.pieces.map((p) => ({
        id: p.id,
        name: p.name,
        category: p.brandTag,
        price: Math.round(p.price * 0.9),
        image: p.image,
      })),
      `Added full "${activeLook.title}" look (10% bundle off) to bag`
    );
  };

  return (
    <section
      id="try-the-look"
      className="w-full bg-white border-t border-[#F0EAE1]"
    >
      <div className="mx-auto flex max-w-[1440px] flex-col lg:flex-row">
        {/* Left: White Model Stage */}
        <div className="relative flex flex-1 flex-col justify-between px-6 pt-12 pb-8 sm:px-10 lg:px-12">
          {/* Top Headline */}
          <div className="relative z-20 max-w-[520px]">
            <div className="mb-2.5 flex items-center gap-2.5">
              <span className="h-[1.5px] w-5 bg-[#C59B3E]" />
              <span className="text-[11px] font-semibold tracking-[0.22em] text-[#78716C] uppercase">
                Styled Head to Toe
              </span>
            </div>
            <h2 className="text-[38px] sm:text-[50px] font-extrabold leading-[1.05] tracking-[-0.025em] text-[#141210]">
              Try the <span className="text-[#7A1224]">Look.</span>
            </h2>
            <p className="mt-2 text-[14px] text-[#57534E]">
              Eight looks, styled head to toe. Tap a look to see the pieces
            </p>
          </div>

          {/* Model Carousel Stage */}
          <div
            onPointerDown={handlePointerDown}
            onPointerUp={handlePointerUp}
            onWheel={handleWheel}
            className="relative my-4 h-[430px] sm:h-[490px] w-full overflow-hidden select-none cursor-grab active:cursor-grabbing"
          >
            {TRY_THE_LOOKS.map((look, idx) => {
              const len = TRY_THE_LOOKS.length;
              let offset = idx - activeIndex;
              if (offset > len / 2) offset -= len;
              if (offset < -len / 2) offset += len;

              const abs = Math.abs(offset);
              const isVisible = abs <= 2;

              // Spacing & depth-of-field blur
              const translateX = offset * 215;
              const scale = offset === 0 ? 1 : abs === 1 ? 0.84 : 0.68;
              const opacity = offset === 0 ? 1 : abs === 1 ? 0.92 : abs === 2 ? 0.55 : 0;
              const blurPx = offset === 0 ? 0 : abs === 1 ? 0.6 : 4;
              const zIndex = 30 - abs * 10;

              return (
                <button
                  key={look.id}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  aria-label={`Select ${look.title}`}
                  style={{
                    transform: `translate3d(calc(-50% + ${translateX}px), 0, 0) scale(${scale})`,
                    opacity: isVisible ? opacity : 0,
                    filter: blurPx > 0 ? `blur(${blurPx}px)` : "none",
                    zIndex,
                    pointerEvents: isVisible ? "auto" : "none",
                  }}
                  className="absolute bottom-0 left-1/2 h-[410px] sm:h-[470px] w-[230px] sm:w-[270px] origin-bottom transition-all duration-500 ease-out focus:outline-none cursor-pointer"
                >
                  <img
                    src={look.modelImage}
                    alt={look.title}
                    draggable={false}
                    className="h-full w-full object-contain object-bottom drop-shadow-[0_14px_20px_rgba(0,0,0,0.08)]"
                  />
                </button>
              );
            })}
          </div>

          {/* Bottom Navigation Bar */}
          <div className="relative z-20 flex flex-wrap items-center justify-between gap-4 pt-2 border-t border-[#F4EFE8]">
            <div className="flex items-center gap-4">
              <button
                type="button"
                onClick={() => goTo(activeIndex - 1)}
                aria-label="Previous look"
                className="flex h-8 w-8 items-center justify-center rounded-full text-[#44403C] transition hover:bg-[#F5EFE6] cursor-pointer"
              >
                <ArrowLeft className="h-4 w-4" />
              </button>

              <div className="flex flex-col gap-1.5">
                <div className="h-[2px] w-32 sm:w-44 bg-[#E7E2DA] overflow-hidden rounded-full">
                  <div
                    className="h-full bg-[#141210] transition-all duration-300"
                    style={{
                      width: `${((activeIndex + 1) / TRY_THE_LOOKS.length) * 100}%`,
                    }}
                  />
                </div>
                <span className="text-[11px] font-medium text-[#78716C]">
                  {activeLook.number} of {TRY_THE_LOOKS.length} ·{" "}
                  <span className="text-[#141210] font-semibold">{activeLook.title}</span>
                </span>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <span className="text-[11px] text-[#78716C]">• Scroll or drag</span>
              <button
                type="button"
                onClick={() => goTo(activeIndex + 1)}
                aria-label="Next look"
                className="flex h-8 w-8 items-center justify-center rounded-full text-[#44403C] transition hover:bg-[#F5EFE6] cursor-pointer"
              >
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Right: "In this look" Panel */}
        <aside className="flex w-full flex-col justify-between border-t lg:border-t-0 lg:border-l border-[#EAE3D9] bg-white px-6 py-7 lg:w-[370px] xl:w-[395px] shrink-0">
          <div>
            <h3 className="text-[14px] font-medium text-[#57534E] pb-4 border-b border-[#F2ECE3]">
              In this look
            </h3>

            <ul className="divide-y divide-[#F2ECE3]">
              {activeLook.pieces.map((piece, idx) => {
                const liked = isWishlisted(piece.id);
                return (
                  <li key={piece.id} className="flex items-center gap-3.5 py-3.5">
                    <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-md border border-[#EDE6DC] bg-white p-1">
                      <img
                        src={piece.image}
                        alt={piece.name}
                        className="h-full w-full object-contain"
                      />
                      <span className="absolute top-0.5 right-1 text-[9px] font-medium text-[#A8A29E]">
                        {idx + 1}
                      </span>
                    </div>

                    <div className="min-w-0 flex-1">
                      <p className="text-[9.5px] font-semibold tracking-[0.14em] text-[#8C847B] uppercase">
                        {piece.brandTag}
                      </p>
                      <p className="truncate text-[13px] font-medium text-[#141210]">
                        {piece.name}
                      </p>
                      <p className="mt-0.5 text-[12px] text-[#57534E]">
                        {formatINR(piece.price)}
                      </p>
                    </div>

                    <div className="flex items-center gap-1.5 shrink-0">
                      <button
                        type="button"
                        onClick={() => toggleWishlist(piece.id, piece.name)}
                        aria-label={`Wishlist ${piece.name}`}
                        className="flex h-7 w-7 items-center justify-center rounded-full text-[#78716C] transition hover:bg-[#FAF6EE] hover:text-[#7A1224] cursor-pointer"
                      >
                        <Heart
                          className={`h-4 w-4 ${liked ? "fill-[#7A1224] text-[#7A1224]" : ""}`}
                        />
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          addToBag({
                            id: piece.id,
                            name: piece.name,
                            category: piece.brandTag,
                            price: piece.price,
                            image: piece.image,
                          })
                        }
                        aria-label={`Add ${piece.name} to bag`}
                        className="flex h-7 w-7 items-center justify-center rounded-full text-[#44403C] transition hover:bg-[#FAF6EE] hover:text-[#141210] cursor-pointer"
                      >
                        <Plus className="h-4 w-4" />
                      </button>
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Bundle Footer */}
          <div className="mt-4 border-t border-[#EAE3D9] pt-4">
            <div className="flex items-end justify-between">
              <div>
                <p className="text-[12.5px] font-medium text-[#141210]">Complete the look</p>
                <p className="text-[11px] text-[#78716C]">Bundle all 6 pieces · save 10%</p>
              </div>
              <div className="text-right">
                <span className="mr-2 text-[11px] text-[#A8A29E] line-through">
                  {formatINR(rawTotal)}
                </span>
                <span className="text-[17px] font-bold text-[#141210]">
                  {formatINR(discountedTotal)}
                </span>
              </div>
            </div>

            <div className="mt-4 flex items-center gap-2.5">
              <button
                type="button"
                onClick={handleAddFullLook}
                className="flex flex-1 items-center justify-between rounded-full bg-[#7A1224] py-2.5 pl-6 pr-2.5 text-[13.5px] font-semibold text-white shadow-md transition hover:bg-[#93182E] cursor-pointer"
              >
                <span>Add full look to bag</span>
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-white text-[#7A1224]">
                  <ShoppingCart className="h-3.5 w-3.5" />
                </span>
              </button>

              <button
                type="button"
                onClick={() => toggleWishlist(activeLook.id, activeLook.title)}
                aria-label="Save full look"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-[#E5DEC9] text-[#44403C] transition hover:border-[#7A1224] hover:text-[#7A1224] cursor-pointer"
              >
                <Heart
                  className={`h-4 w-4 ${
                    isWishlisted(activeLook.id) ? "fill-[#7A1224] text-[#7A1224]" : ""
                  }`}
                />
              </button>
            </div>
          </div>
        </aside>
      </div>
    </section>
  );
}
