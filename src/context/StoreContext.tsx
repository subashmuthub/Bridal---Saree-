"use client";

import React, { createContext, useContext, useState, useCallback, useEffect } from "react";
import { BagItem } from "@/data/catalog";

interface StoreContextValue {
  bag: BagItem[];
  wishlist: string[];
  bagOpen: boolean;
  wishlistOpen: boolean;
  storeModalOpen: boolean;
  toastMessage: string | null;
  setBagOpen: (open: boolean) => void;
  setWishlistOpen: (open: boolean) => void;
  setStoreModalOpen: (open: boolean) => void;
  addToBag: (item: Omit<BagItem, "quantity">) => void;
  addMultipleToBag: (items: Omit<BagItem, "quantity">[], label?: string) => void;
  removeFromBag: (id: string, size?: string) => void;
  updateQuantity: (id: string, delta: number, size?: string) => void;
  toggleWishlist: (id: string, label?: string) => void;
  isWishlisted: (id: string) => boolean;
  bagCount: number;
  bagTotal: number;
  showToast: (msg: string) => void;
}

const StoreContext = createContext<StoreContextValue | null>(null);

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [bag, setBag] = useState<BagItem[]>([]);
  const [wishlist, setWishlist] = useState<string[]>([]);
  const [bagOpen, setBagOpen] = useState(false);
  const [wishlistOpen, setWishlistOpen] = useState(false);
  const [storeModalOpen, setStoreModalOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = useCallback((msg: string) => {
    setToastMessage(msg);
  }, []);

  useEffect(() => {
    if (!toastMessage) return;
    const t = setTimeout(() => setToastMessage(null), 2600);
    return () => clearTimeout(t);
  }, [toastMessage]);

  const addToBag = useCallback(
    (item: Omit<BagItem, "quantity">) => {
      setBag((prev) => {
        const idx = prev.findIndex((x) => x.id === item.id && x.size === item.size);
        if (idx >= 0) {
          const updated = [...prev];
          updated[idx] = { ...updated[idx], quantity: updated[idx].quantity + 1 };
          return updated;
        }
        return [...prev, { ...item, quantity: 1 }];
      });
      showToast(`Added "${item.name}" to your bag`);
    },
    [showToast]
  );

  const addMultipleToBag = useCallback(
    (items: Omit<BagItem, "quantity">[], label?: string) => {
      setBag((prev) => {
        const updated = [...prev];
        for (const item of items) {
          const idx = updated.findIndex((x) => x.id === item.id && x.size === item.size);
          if (idx >= 0) {
            updated[idx] = { ...updated[idx], quantity: updated[idx].quantity + 1 };
          } else {
            updated.push({ ...item, quantity: 1 });
          }
        }
        return updated;
      });
      showToast(label || `Added ${items.length} pieces to your bag`);
    },
    [showToast]
  );

  const removeFromBag = useCallback((id: string, size?: string) => {
    setBag((prev) => prev.filter((x) => !(x.id === id && x.size === size)));
  }, []);

  const updateQuantity = useCallback((id: string, delta: number, size?: string) => {
    setBag((prev) =>
      prev
        .map((x) =>
          x.id === id && x.size === size ? { ...x, quantity: x.quantity + delta } : x
        )
        .filter((x) => x.quantity > 0)
    );
  }, []);

  const toggleWishlist = useCallback(
    (id: string, label?: string) => {
      setWishlist((prev) => {
        const exists = prev.includes(id);
        showToast(
          exists
            ? `Removed ${label || "item"} from wishlist`
            : `Saved ${label || "item"} to wishlist`
        );
        return exists ? prev.filter((x) => x !== id) : [...prev, id];
      });
    },
    [showToast]
  );

  const isWishlisted = useCallback((id: string) => wishlist.includes(id), [wishlist]);

  const bagCount = bag.reduce((sum, item) => sum + item.quantity, 0);
  const bagTotal = bag.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <StoreContext.Provider
      value={{
        bag,
        wishlist,
        bagOpen,
        wishlistOpen,
        storeModalOpen,
        toastMessage,
        setBagOpen,
        setWishlistOpen,
        setStoreModalOpen,
        addToBag,
        addMultipleToBag,
        removeFromBag,
        updateQuantity,
        toggleWishlist,
        isWishlisted,
        bagCount,
        bagTotal,
        showToast,
      }}
    >
      {children}
    </StoreContext.Provider>
  );
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error("useStore must be used inside StoreProvider");
  return ctx;
}
