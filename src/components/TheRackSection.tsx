"use client";

import React, { useState, useMemo, useEffect } from "react";
import { ArrowLeft, ArrowRight, Heart, MapPin, X } from "lucide-react";
import {
  RACK_FILTERS,
  RACK_PRODUCTS,
  RackCategory,
  RackProduct,
  formatINR,
} from "@/data/catalog";
import { useStore } from "@/context/StoreContext";

const SIZES = ["34", "36", "38", "40", "42"];

export default function TheRackSection() {
  const [activeFilter, setActiveFilter] = useState<"All pieces" | RackCategory>("Silk Sarees");
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [viewSide, setViewSide] = useState<"FRONT" | "BACK">("FRONT");
  const [selectedSize, setSelectedSize] = useState<string | null>(null);
  const [availabilityOpen, setAvailabilityOpen] = useState(false);

  const { addToBag, toggleWishlist, isWishlisted } = useStore();

  const filteredProducts = useMemo(() => {
    if (activeFilter === "All pieces") return RACK_PRODUCTS;
    return RACK_PRODUCTS.filter((p) => p.tags.includes(activeFilter));
  }, [activeFilter]);

  const activeProduct: RackProduct | null = useMemo(
    () => filteredProducts.find((p) => p.id === selectedId) || null,
    [filteredProducts, selectedId]
  );

  const hoveredProduct: RackProduct | null = useMemo(
    () =>
      filteredProducts.find((p) => p.id === hoveredId) ||
      filteredProducts[Math.floor(filteredProducts.length / 2)] ||
      null,
    [filteredProducts, hoveredId]
  );

  useEffect(() => {
    setViewSide("FRONT");
    setSelectedSize(null);
    setAvailabilityOpen(false);
  }, [selectedId]);

  const stepSelected = (delta: number) => {
    if (!selectedId || filteredProducts.length === 0) return;
    const idx = filteredProducts.findIndex((p) => p.id === selectedId);
    const nextIdx = ((idx + delta) % filteredProducts.length + filteredProducts.length) % filteredProducts.length;
    setSelectedId(filteredProducts[nextIdx].id);
  };

  return (
    <section
      id="the-rack"
      className="relative w-full bg-white py-20 lg:py-24 border-t border-[#F0EAE1]"
    >
      <div className="mx-auto max-w-[1400px] px-6 sm:px-10">
        {/* Header */}
        <div className="text-center">
          <div className="mb-3 inline-flex items-center gap-2.5">
            <span className="h-[1.5px] w-5 bg-[#C59B3E]" />
            <span className="text-[11px] font-semibold tracking-[0.22em] text-[#78716C] uppercase">
              The Collection
            </span>
          </div>
          <h2 className="text-[36px] sm:text-[48px] lg:text-[54px] font-extrabold leading-[1.06] tracking-[-0.025em] text-[#141210]">
            Every silk, <span className="text-gold-maroon">on the rail.</span>
          </h2>
        </div>

        {/* Filter Chips */}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-2.5">
          {RACK_FILTERS.map((chip) => {
            const isActive = activeFilter === chip.label;
            return (
              <button
                key={chip.label}
                type="button"
                onClick={() => {
                  setActiveFilter(chip.label);
                  setHoveredId(null);
                  setSelectedId(null);
                }}
                className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-[13px] font-medium transition-all duration-300 cursor-pointer ${
                  isActive
                    ? "bg-[#7A1224] text-white ring-2 ring-[#7A1224] ring-offset-2 ring-offset-white shadow-md"
                    : "border border-[#EFE5D6] bg-white text-[#292524] hover:border-[#C59B3E]"
                }`}
              >
                <span>{chip.label}</span>
                <span
                  className={`flex h-5 min-w-5 items-center justify-center rounded-full px-1.5 text-[11px] font-bold ${
                    isActive
                      ? "bg-white text-[#7A1224]"
                      : "bg-[#FBF3E8] text-[#B87A4B]"
                  }`}
                >
                  {chip.count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Chrome Clothes Rail & Hangers */}
        <div
          className={`relative mt-14 transition-all duration-500 ${
            activeProduct ? "blur-md opacity-35 pointer-events-none scale-[0.98]" : ""
          }`}
        >
          {/* Thin metallic chrome rod with sphere finials */}
          <div className="relative mx-auto max-w-[1160px] pt-2">
            <div className="relative z-10 flex items-center">
              <span className="h-3.5 w-3.5 rounded-full bg-gradient-to-br from-white via-[#B8BCC2] to-[#74787E] shadow-sm shrink-0" />
              <div className="h-[7px] w-full bg-gradient-to-b from-[#F4F5F7] via-[#C1C4CA] to-[#8B8F96] shadow-[0_3px_8px_rgba(0,0,0,0.16)]" />
              <span className="h-3.5 w-3.5 rounded-full bg-gradient-to-br from-white via-[#B8BCC2] to-[#74787E] shadow-sm shrink-0" />
            </div>

            {/* Hanger Strip */}
            <div
              className={`no-scrollbar -mt-[14px] flex items-start gap-1 sm:gap-2 overflow-x-auto pb-8 pt-1 ${
                filteredProducts.length <= 9 ? "justify-center" : "justify-start px-6"
              }`}
            >
              {filteredProducts.map((product) => {
                const isHovered = hoveredId === product.id;
                const isBlouse = product.primaryType.includes("Blouses");
                const isCenterDefault =
                  !hoveredId &&
                  filteredProducts.length > 2 &&
                  product.id === filteredProducts[Math.floor(filteredProducts.length / 2)]?.id;
                const highlighted = isHovered || isCenterDefault;

                return (
                  <button
                    key={product.id}
                    type="button"
                    onMouseEnter={() => setHoveredId(product.id)}
                    onMouseLeave={() => setHoveredId(null)}
                    onClick={() => setSelectedId(product.id)}
                    aria-label={`Inspect ${product.name}`}
                    className={`group relative flex shrink-0 flex-col items-center transition-all duration-300 ease-out focus:outline-none cursor-pointer ${
                      highlighted
                        ? "z-30 scale-[1.12] translate-y-2 mx-2 sm:mx-4"
                        : "z-10 scale-95 opacity-95 hover:opacity-100 -mx-2 sm:-mx-3"
                    }`}
                  >
                    <div
                      className={`relative transition-all duration-300 ${
                        isBlouse
                          ? "h-[230px] w-[170px] sm:h-[260px] sm:w-[195px]"
                          : "h-[310px] w-[145px] sm:h-[365px] sm:w-[172px]"
                      }`}
                    >
                      <img
                        src={product.image}
                        alt={product.name}
                        draggable={false}
                        className={`h-full w-full object-contain object-top transition-all duration-300 ${
                          highlighted
                            ? "drop-shadow-[0_24px_30px_rgba(0,0,0,0.26)]"
                            : "drop-shadow-[0_12px_18px_rgba(0,0,0,0.14)]"
                        }`}
                      />
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Active / Hovered Name & Price below rail */}
          <div className="mt-2 min-h-[28px] text-center">
            {hoveredProduct && (
              <p className="text-[11px] font-medium tracking-[0.22em] text-[#57534E] uppercase">
                {hoveredProduct.name}
                <span className="mx-2 text-[#C59B3E]">·</span>
                <span className="text-[#141210] font-semibold">
                  {formatINR(hoveredProduct.price, true)}
                </span>
              </p>
            )}
          </div>

          {/* Captions */}
          <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-[#F4EFE8] pt-4 text-[10px] font-medium tracking-[0.22em] text-[#8C847B] uppercase">
            <span>Explore the collection · {filteredProducts.length} pieces</span>
            <span>AI-generated studio imagery · Demo collection</span>
          </div>
        </div>
      </div>

      {/* Rack Detail Lifted Overlay (Prompt 6) */}
      {activeProduct && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeProduct.name}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-white/80 backdrop-blur-md px-6 py-8 overflow-y-auto"
        >
          {/* Close × top right */}
          <button
            type="button"
            onClick={() => setSelectedId(null)}
            className="fixed top-6 right-6 sm:right-10 z-50 inline-flex items-center gap-2 rounded-full border border-[#E5DEC9] bg-white px-4 py-1.5 text-[11px] font-semibold tracking-[0.2em] text-[#292524] uppercase shadow-sm transition hover:border-[#7A1224] hover:text-[#7A1224] cursor-pointer"
          >
            <span>Close</span>
            <X className="h-3.5 w-3.5" />
          </button>

          {/* Left / Right arrows */}
          <button
            type="button"
            onClick={() => stepSelected(-1)}
            aria-label="Previous piece on rack"
            className="fixed left-4 sm:left-10 top-1/2 -translate-y-1/2 z-50 flex h-11 w-11 items-center justify-center rounded-full border border-[#E5DEC9] bg-white text-[#292524] shadow-md transition hover:border-[#141210] hover:scale-105 cursor-pointer"
          >
            <ArrowLeft className="h-4.5 w-4.5" />
          </button>

          <button
            type="button"
            onClick={() => stepSelected(1)}
            aria-label="Next piece on rack"
            className="fixed right-4 sm:right-10 top-1/2 -translate-y-1/2 z-50 flex h-11 w-11 items-center justify-center rounded-full border border-[#E5DEC9] bg-white text-[#292524] shadow-md transition hover:border-[#141210] hover:scale-105 cursor-pointer"
          >
            <ArrowRight className="h-4.5 w-4.5" />
          </button>

          {/* Lifted Hanger Product Stage */}
          <div className="relative flex w-full max-w-[540px] flex-col items-center text-center animate-in fade-in zoom-in-95 duration-200">
            <div className="relative flex h-[300px] sm:h-[360px] w-full items-center justify-center">
              <img
                src={activeProduct.image}
                alt={activeProduct.name}
                style={{
                  transform:
                    viewSide === "BACK"
                      ? "perspective(900px) rotateY(180deg) scale(1.03)"
                      : "perspective(900px) rotateY(0deg) scale(1)",
                  filter:
                    viewSide === "BACK"
                      ? "brightness(0.95) contrast(1.06) drop-shadow(0 26px 34px rgba(0,0,0,0.22))"
                      : "drop-shadow(0 26px 34px rgba(0,0,0,0.22))",
                }}
                className="h-full w-auto object-contain transition-all duration-500"
              />
              {viewSide === "BACK" && (
                <div className="absolute bottom-2 rounded-full bg-[#141210]/85 px-3.5 py-1 text-[10.5px] font-medium text-[#FAF5EB] backdrop-blur-sm">
                  Reverse Pallu &amp; Back View · {activeProduct.backNote}
                </div>
              )}
            </div>

            {/* Spaced Capitals Name & Price */}
            <h3 className="mt-4 text-[14px] sm:text-[15px] font-bold tracking-[0.18em] text-[#141210] uppercase">
              {activeProduct.name}
            </h3>
            <p className="mt-1 text-[14px] font-medium text-[#57534E]">
              {formatINR(activeProduct.price, true)}
            </p>
            <p className="mt-1 max-w-[380px] text-[12px] text-[#78716C]">
              {activeProduct.weaveNote}
            </p>

            {/* Front / Back Toggle */}
            <div className="mt-4 inline-flex items-center rounded-full border border-[#D6CFC5] bg-white p-0.5">
              {(["FRONT", "BACK"] as const).map((side) => (
                <button
                  key={side}
                  type="button"
                  onClick={() => setViewSide(side)}
                  className={`rounded-full px-4 py-1 text-[10.5px] font-semibold tracking-[0.16em] transition cursor-pointer ${
                    viewSide === side
                      ? "bg-[#141210] text-white"
                      : "text-[#57534E] hover:text-[#141210]"
                  }`}
                >
                  {side}
                </button>
              ))}
            </div>

            {/* Size Chips 34-42 */}
            <div className="mt-4 flex items-center justify-center gap-2">
              {SIZES.map((sz) => {
                const chosen = selectedSize === sz;
                return (
                  <button
                    key={sz}
                    type="button"
                    onClick={() => setSelectedSize(sz)}
                    className={`flex h-9 w-9 items-center justify-center rounded-full border text-[12px] font-medium transition cursor-pointer ${
                      chosen
                        ? "border-[#7A1224] bg-[#7A1224] text-white font-semibold"
                        : "border-[#D6CFC5] bg-white text-[#44403C] hover:border-[#141210]"
                    }`}
                  >
                    {sz}
                  </button>
                );
              })}
            </div>

            {/* Select a size / Add to bag + Heart */}
            <div className="mt-4 flex items-center justify-center gap-2.5">
              <button
                type="button"
                disabled={!selectedSize}
                onClick={() => {
                  if (!selectedSize) return;
                  addToBag({
                    id: activeProduct.id,
                    name: activeProduct.name,
                    category: `NOOLAM · ${activeProduct.primaryType.toUpperCase()}`,
                    price: activeProduct.price,
                    image: activeProduct.image,
                    size: selectedSize,
                  });
                }}
                className={`min-w-[200px] rounded-full px-7 py-2.5 text-[11.5px] font-bold tracking-[0.16em] uppercase transition ${
                  selectedSize
                    ? "bg-[#7A1224] text-white shadow-md hover:bg-[#93182E] cursor-pointer"
                    : "bg-[#D8D7D4] text-white cursor-not-allowed"
                }`}
              >
                {selectedSize ? `Add to bag · Size ${selectedSize}` : "Select a size"}
              </button>

              <button
                type="button"
                onClick={() => toggleWishlist(activeProduct.id, activeProduct.name)}
                aria-label={`Wishlist ${activeProduct.name}`}
                className="flex h-10 w-10 items-center justify-center rounded-full border border-[#D6CFC5] bg-white text-[#292524] transition hover:border-[#7A1224] hover:text-[#7A1224] cursor-pointer"
              >
                <Heart
                  className={`h-4 w-4 ${
                    isWishlisted(activeProduct.id) ? "fill-[#7A1224] text-[#7A1224]" : ""
                  }`}
                />
              </button>
            </div>

            {/* See Availability */}
            <button
              type="button"
              onClick={() => setAvailabilityOpen((v) => !v)}
              className="mt-3.5 text-[10.5px] font-semibold tracking-[0.2em] text-[#292524] underline underline-offset-4 hover:text-[#7A1224] cursor-pointer"
            >
              SEE AVAILABILITY
            </button>

            {availabilityOpen && (
              <div className="mt-3 w-full max-w-[380px] rounded-2xl border border-[#EAE3D9] bg-[#FAF7F2] p-4 text-left shadow-sm">
                <p className="mb-2 flex items-center gap-1.5 text-[11px] font-bold tracking-[0.15em] text-[#7A1224] uppercase">
                  <MapPin className="h-3.5 w-3.5" /> Showroom Availability
                </p>
                <ul className="space-y-1.5 text-[12px]">
                  {activeProduct.availability.map((row) => (
                    <li key={row.store} className="flex items-center justify-between gap-2">
                      <span className="font-medium text-[#292524]">{row.store}</span>
                      <span className="text-[#15803D] font-medium">{row.status}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
