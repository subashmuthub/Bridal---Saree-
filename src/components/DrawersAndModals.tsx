"use client";

import React from "react";
import { CheckCircle2, Heart, MapPin, Minus, Plus, ShoppingBag, Trash2, X } from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { formatINR } from "@/data/catalog";

const SHOWROOMS = [
  {
    city: "Kanchipuram · Loom House",
    address: "42 Gandhi Road, Near Ekambareswarar Temple, Kanchipuram 631501",
    hours: "10:00 AM – 8:30 PM · Daily",
  },
  {
    city: "Chennai · Mylapore Flagship",
    address: "18 Luz Church Road, Mylapore, Chennai 600004",
    hours: "10:30 AM – 9:00 PM · Daily",
  },
  {
    city: "Bengaluru · Indiranagar Salon",
    address: "100 Feet Road, HAL 2nd Stage, Bengaluru 560038",
    hours: "11:00 AM – 8:30 PM · Tue–Sun",
  },
];

export default function DrawersAndModals() {
  const {
    bag,
    wishlist,
    bagOpen,
    wishlistOpen,
    storeModalOpen,
    toastMessage,
    setBagOpen,
    setWishlistOpen,
    setStoreModalOpen,
    removeFromBag,
    updateQuantity,
    toggleWishlist,
    bagTotal,
    showToast,
  } = useStore();

  return (
    <>
      {/* Floating Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-6 left-1/2 z-50 -translate-x-1/2 flex items-center gap-2.5 rounded-full border border-[#E5C377]/45 bg-[#1D0D10]/95 px-5 py-2.5 text-[13px] font-medium text-[#FAF5EB] shadow-2xl backdrop-blur-md">
          <CheckCircle2 className="h-4 w-4 text-[#E5C377] shrink-0" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Shopping Bag Slide-Over Drawer */}
      {bagOpen && (
        <div className="fixed inset-0 z-50 flex justify-end bg-black/50 backdrop-blur-sm">
          <div className="flex h-full w-full max-w-[420px] flex-col bg-white shadow-2xl">
            <div className="flex items-center justify-between border-b border-[#EFE8DC] px-6 py-5">
              <div className="flex items-center gap-2.5">
                <ShoppingBag className="h-5 w-5 text-[#7A1224]" />
                <h3 className="text-[16px] font-bold text-[#141210]">Your NOOLAM Bag</h3>
              </div>
              <button
                type="button"
                onClick={() => setBagOpen(false)}
                aria-label="Close bag"
                className="flex h-8 w-8 items-center justify-center rounded-full hover:bg-[#FAF6EE] cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-6 py-4">
              {bag.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center text-center py-12">
                  <ShoppingBag className="h-10 w-10 text-[#D6CFC5]" />
                  <p className="mt-3 text-[15px] font-semibold text-[#292524]">
                    Your silk bag is empty
                  </p>
                  <p className="mt-1 text-[13px] text-[#78716C]">
                    Explore Try the Look, Pick a Silk, or The Rack to add handwoven pieces.
                  </p>
                </div>
              ) : (
                <ul className="divide-y divide-[#F2ECE3]">
                  {bag.map((item) => (
                    <li
                      key={`${item.id}-${item.size || "std"}`}
                      className="flex items-center gap-3.5 py-4"
                    >
                      <img
                        src={item.image}
                        alt={item.name}
                        className="h-16 w-16 rounded-lg border border-[#EFE8DC] object-contain bg-[#FAF7F2] p-1 shrink-0"
                      />
                      <div className="min-w-0 flex-1">
                        <p className="text-[10px] font-semibold tracking-[0.14em] text-[#8C847B] uppercase">
                          {item.category}
                          {item.size ? ` · SIZE ${item.size}` : ""}
                        </p>
                        <p className="truncate text-[13.5px] font-semibold text-[#141210]">
                          {item.name}
                        </p>
                        <p className="mt-0.5 text-[13px] font-medium text-[#7A1224]">
                          {formatINR(item.price)}
                        </p>
                      </div>

                      <div className="flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => updateQuantity(item.id, -1, item.size)}
                          className="flex h-7 w-7 items-center justify-center rounded-full border border-[#E5DEC9] text-[#292524] hover:bg-[#FAF6EE] cursor-pointer"
                        >
                          <Minus className="h-3 w-3" />
                        </button>
                        <span className="w-5 text-center text-[12px] font-semibold">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => updateQuantity(item.id, 1, item.size)}
                          className="flex h-7 w-7 items-center justify-center rounded-full border border-[#E5DEC9] text-[#292524] hover:bg-[#FAF6EE] cursor-pointer"
                        >
                          <Plus className="h-3 w-3" />
                        </button>
                        <button
                          type="button"
                          onClick={() => removeFromBag(item.id, item.size)}
                          aria-label="Remove item"
                          className="ml-1 text-[#A8A29E] hover:text-[#7A1224] cursor-pointer"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {bag.length > 0 && (
              <div className="border-t border-[#EFE8DC] bg-[#FAF7F2] px-6 py-5">
                <div className="flex items-center justify-between text-[14px]">
                  <span className="text-[#57534E]">Estimated Subtotal</span>
                  <span className="text-[18px] font-bold text-[#141210]">
                    {formatINR(bagTotal)}
                  </span>
                </div>
                <p className="mt-1 text-[11px] text-[#78716C]">
                  Complimentary insured shipping &amp; handloom silk care pouch included.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setBagOpen(false);
                    showToast("Concierge checkout link prepared for your NOOLAM order");
                  }}
                  className="mt-4 w-full rounded-full bg-[#7A1224] py-3 text-[13.5px] font-semibold text-white shadow-md transition hover:bg-[#93182E] cursor-pointer"
                >
                  Proceed to Heritage Checkout
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Wishlist Drawer */}
      {wishlistOpen && (
        <div className="fixed inset-0 z-50 flex justify-end bg-black/50 backdrop-blur-sm">
          <div className="flex h-full w-full max-w-[380px] flex-col bg-white shadow-2xl">
            <div className="flex items-center justify-between border-b border-[#EFE8DC] px-6 py-5">
              <div className="flex items-center gap-2.5">
                <Heart className="h-5 w-5 text-[#7A1224]" />
                <h3 className="text-[16px] font-bold text-[#141210]">
                  Saved Silks ({wishlist.length})
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setWishlistOpen(false)}
                aria-label="Close wishlist"
                className="flex h-8 w-8 items-center justify-center rounded-full hover:bg-[#FAF6EE] cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-6 py-5">
              {wishlist.length === 0 ? (
                <p className="text-center text-[13.5px] text-[#78716C] py-12">
                  Tap the heart icon on any saree, blouse, or accessory to save it here.
                </p>
              ) : (
                <ul className="space-y-3">
                  {wishlist.map((id) => (
                    <li
                      key={id}
                      className="flex items-center justify-between rounded-xl border border-[#EFE8DC] px-4 py-3"
                    >
                      <span className="text-[13px] font-medium text-[#292524] capitalize">
                        {id.replace(/-/g, " ")}
                      </span>
                      <button
                        type="button"
                        onClick={() => toggleWishlist(id)}
                        className="text-[11px] font-semibold text-[#7A1224] hover:underline cursor-pointer"
                      >
                        Remove
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Visit the Store Modal */}
      {storeModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm">
          <div className="relative w-full max-w-[540px] rounded-[24px] border border-[#E5C377]/40 bg-white p-7 shadow-2xl">
            <button
              type="button"
              onClick={() => setStoreModalOpen(false)}
              aria-label="Close store dialog"
              className="absolute top-5 right-5 flex h-8 w-8 items-center justify-center rounded-full hover:bg-[#FAF6EE] cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>

            <p className="text-[10.5px] font-semibold tracking-[0.22em] text-[#C59B3E] uppercase">
              Heritage Flagships
            </p>
            <h3 className="mt-1 text-[26px] font-extrabold text-[#141210]">
              Visit a NOOLAM Showroom
            </h3>
            <p className="mt-1 text-[13px] text-[#57534E]">
              Experience handwoven Kanchipuram silks in person with private bridal draping consultations.
            </p>

            <div className="mt-5 space-y-3.5">
              {SHOWROOMS.map((s) => (
                <div
                  key={s.city}
                  className="rounded-2xl border border-[#EFE8DC] bg-[#FAF7F2] p-4"
                >
                  <p className="flex items-center gap-2 text-[14px] font-bold text-[#7A1224]">
                    <MapPin className="h-4 w-4 shrink-0" />
                    {s.city}
                  </p>
                  <p className="mt-1 text-[12.5px] text-[#44403C]">{s.address}</p>
                  <p className="mt-1 text-[11px] font-medium text-[#78716C]">{s.hours}</p>
                </div>
              ))}
            </div>

            <button
              type="button"
              onClick={() => {
                setStoreModalOpen(false);
                showToast("Private bridal draping appointment request received");
              }}
              className="mt-5 w-full rounded-full bg-[#7A1224] py-3 text-[13.5px] font-semibold text-white transition hover:bg-[#93182E] cursor-pointer"
            >
              Book a Private Draping Appointment
            </button>
          </div>
        </div>
      )}
    </>
  );
}
