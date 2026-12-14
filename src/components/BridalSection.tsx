"use client";

import React, { useState } from "react";
import { ArrowLeft, ArrowRight, Heart } from "lucide-react";
import { BRIDAL_COLLECTION, formatINR } from "@/data/catalog";
import { useStore } from "@/context/StoreContext";

export default function BridalSection() {
  // Default to index 3 ("Manjal Kalyanam Pattu") to match showcase screenshot
  const [activeIndex, setActiveIndex] = useState(3);
  const { addToBag, toggleWishlist, isWishlisted } = useStore();

  const len = BRIDAL_COLLECTION.length;
  const activeSaree = BRIDAL_COLLECTION[activeIndex];
  const liked = isWishlisted(activeSaree.id);

  const step = (delta: number) => {
    setActiveIndex((prev) => ((prev + delta) % len + len) % len);
  };

  return (
    <section
      id="bridal"
      className="w-full overflow-hidden bg-white py-20 lg:py-24 border-t border-[#F0EAE1]"
    >
      <div className="mx-auto max-w-[1440px] px-6 sm:px-10 text-center">
        {/* Eyebrow & Headline */}
        <div className="mb-2.5 inline-flex items-center gap-2.5">
          <span className="h-[1.5px] w-5 bg-[#C59B3E]" />
          <span className="text-[11px] font-semibold tracking-[0.22em] text-[#78716C] uppercase">
            For the Muhurtham and Every Vow After
          </span>
        </div>

        <h2 className="text-[38px] sm:text-[50px] lg:text-[54px] font-extrabold leading-[1.06] tracking-[-0.025em] text-[#141210]">
          The Bridal <span className="text-[#7A1224]">Collection</span>
        </h2>

        {/* Curved Arch Carousel */}
        <div className="relative mx-auto mt-10 h-[370px] sm:h-[420px] w-full flex items-center justify-center">
          {BRIDAL_COLLECTION.map((saree, idx) => {
            let offset = idx - activeIndex;
            if (offset > len / 2) offset -= len;
            if (offset < -len / 2) offset += len;

            const abs = Math.abs(offset);
            const isCenter = offset === 0;

            const translateX = offset * 238;
            const translateY = Math.pow(abs, 1.55) * 18;
            const rotateDeg = offset * 6.5;
            const scale = isCenter ? 1 : abs === 1 ? 0.87 : abs === 2 ? 0.76 : 0.66;
            const opacity = isCenter ? 1 : abs === 1 ? 0.78 : abs === 2 ? 0.56 : 0.36;
            const zIndex = 40 - abs * 10;

            return (
              <button
                key={saree.id}
                type="button"
                onClick={() => setActiveIndex(idx)}
                aria-label={`Select ${saree.name}`}
                style={{
                  transform: `translate3d(${translateX}px, ${translateY}px, 0) rotate(${rotateDeg}deg) scale(${scale})`,
                  opacity,
                  zIndex,
                }}
                className={`group absolute h-[340px] w-[240px] sm:h-[385px] sm:w-[274px] overflow-hidden rounded-t-[160px] rounded-b-[10px] transition-all duration-500 ease-out focus:outline-none cursor-pointer ${
                  isCenter
                    ? "border-[1.5px] border-[#D4A64A] shadow-[0_24px_50px_rgba(0,0,0,0.16)]"
                    : "border border-[#E8DEC8]/70 shadow-[0_14px_30px_rgba(0,0,0,0.08)]"
                }`}
              >
                <img
                  src={saree.image}
                  alt={saree.name}
                  draggable={false}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />

                {/* Discount tag badge */}
                {saree.discountTag && (
                  <span className="absolute top-12 right-5 rotate-12 rounded-md bg-[#7A1224] px-2.5 py-0.5 text-[11px] font-bold text-white shadow-md">
                    {saree.discountTag}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* Center Card Details */}
        <div className="mt-6 flex flex-col items-center">
          <h3 className="text-[22px] sm:text-[26px] font-extrabold tracking-[-0.01em] text-[#141210]">
            {activeSaree.name}
          </h3>
          <p className="mt-1 text-[13px] text-[#78716C]">{activeSaree.fabricNote}</p>
          <div className="mt-1.5 flex items-center gap-2">
            {activeSaree.originalPrice && (
              <span className="text-[13px] text-[#A8A29E] line-through">
                {formatINR(activeSaree.originalPrice)}
              </span>
            )}
            <span className="text-[18px] font-bold text-[#C89B3B]">
              {formatINR(activeSaree.price)}
            </span>
          </div>

          {/* Action Bar: Prev, Add to cart, Heart, Next */}
          <div className="mt-5 flex items-center justify-center gap-3">
            <button
              type="button"
              onClick={() => step(-1)}
              aria-label="Previous bridal saree"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-[#E5DEC9] bg-white text-[#292524] transition hover:border-[#141210] cursor-pointer"
            >
              <ArrowLeft className="h-4 w-4" />
            </button>

            <button
              type="button"
              onClick={() =>
                addToBag({
                  id: activeSaree.id,
                  name: activeSaree.name,
                  category: "NOOLAM · BRIDAL COLLECTION",
                  price: activeSaree.price,
                  image: activeSaree.image,
                })
              }
              className="min-w-[190px] rounded-full bg-[#7A1224] px-8 py-2.5 text-[13.5px] font-semibold text-white shadow-[0_12px_26px_rgba(122,18,36,0.28)] transition hover:bg-[#93182E] cursor-pointer"
            >
              Add to cart
            </button>

            <button
              type="button"
              onClick={() => toggleWishlist(activeSaree.id, activeSaree.name)}
              aria-label={`Wishlist ${activeSaree.name}`}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-[#E5DEC9] bg-white text-[#292524] transition hover:border-[#7A1224] hover:text-[#7A1224] cursor-pointer"
            >
              <Heart
                className={`h-4 w-4 ${liked ? "fill-[#7A1224] text-[#7A1224]" : ""}`}
              />
            </button>

            <button
              type="button"
              onClick={() => step(1)}
              aria-label="Next bridal saree"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-[#E5DEC9] bg-white text-[#292524] transition hover:border-[#141210] cursor-pointer"
            >
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
