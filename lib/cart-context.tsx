"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";

export type CartLine = {
  id: string;
  name: string;
  price: number;
  image: string;
  qty: number;
};

const PROMO_CODES: Record<string, { label: string; rate: number }> = {
  WELCOME10: { label: "10% off your first order", rate: 0.1 },
  VIP20: { label: "20% VIP discount", rate: 0.2 },
};

const CART_KEY = "myb-cart";
const FAVORITES_KEY = "myb-favorites";

type CartContextValue = {
  lines: CartLine[];
  isOpen: boolean;
  count: number;
  subtotal: number;
  promoCode: string | null;
  promoLabel: string | null;
  discount: number;
  promoError: string | null;
  favorites: string[];
  open: () => void;
  close: () => void;
  add: (item: Omit<CartLine, "qty">) => void;
  increment: (id: string) => void;
  decrement: (id: string) => void;
  remove: (id: string) => void;
  clear: () => void;
  applyPromo: (code: string) => void;
  removePromo: () => void;
  toggleFavorite: (id: string) => void;
  isFavorite: (id: string) => boolean;
};

const CartContext = createContext<CartContextValue | null>(null);

function readStorage<T>(key: string, fallback: T): T {
  if (typeof window === "undefined") return fallback;
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [lines, setLines] = useState<CartLine[]>([]);
  const [isOpen, setIsOpen] = useState(false);
  const [promoCode, setPromoCode] = useState<string | null>(null);
  const [promoError, setPromoError] = useState<string | null>(null);
  const [favorites, setFavorites] = useState<string[]>([]);
  const [hydrated, setHydrated] = useState(false);

  // Hydrate from localStorage once on mount (client only).
  useEffect(() => {
    setLines(readStorage(CART_KEY, [] as CartLine[]));
    setFavorites(readStorage(FAVORITES_KEY, [] as string[]));
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    window.localStorage.setItem(CART_KEY, JSON.stringify(lines));
  }, [lines, hydrated]);

  useEffect(() => {
    if (!hydrated) return;
    window.localStorage.setItem(FAVORITES_KEY, JSON.stringify(favorites));
  }, [favorites, hydrated]);

  const add = useCallback((item: Omit<CartLine, "qty">) => {
    setLines((prev) => {
      const existing = prev.find((l) => l.id === item.id);
      if (existing) {
        return prev.map((l) =>
          l.id === item.id ? { ...l, qty: l.qty + 1 } : l
        );
      }
      return [...prev, { ...item, qty: 1 }];
    });
    setIsOpen(true);
  }, []);

  const increment = useCallback((id: string) => {
    setLines((prev) =>
      prev.map((l) => (l.id === id ? { ...l, qty: l.qty + 1 } : l))
    );
  }, []);

  const decrement = useCallback((id: string) => {
    setLines((prev) =>
      prev
        .map((l) => (l.id === id ? { ...l, qty: l.qty - 1 } : l))
        .filter((l) => l.qty > 0)
    );
  }, []);

  const remove = useCallback((id: string) => {
    setLines((prev) => prev.filter((l) => l.id !== id));
  }, []);

  const clear = useCallback(() => {
    setLines([]);
    setPromoCode(null);
    setPromoError(null);
  }, []);
  const open = useCallback(() => setIsOpen(true), []);
  const close = useCallback(() => setIsOpen(false), []);

  const applyPromo = useCallback((code: string) => {
    const normalized = code.trim().toUpperCase();
    if (PROMO_CODES[normalized]) {
      setPromoCode(normalized);
      setPromoError(null);
    } else {
      setPromoError("That code isn't valid. Try WELCOME10 or VIP20.");
    }
  }, []);

  const removePromo = useCallback(() => {
    setPromoCode(null);
    setPromoError(null);
  }, []);

  const toggleFavorite = useCallback((id: string) => {
    setFavorites((prev) =>
      prev.includes(id) ? prev.filter((f) => f !== id) : [...prev, id]
    );
  }, []);

  const isFavorite = useCallback(
    (id: string) => favorites.includes(id),
    [favorites]
  );

  const count = useMemo(
    () => lines.reduce((sum, l) => sum + l.qty, 0),
    [lines]
  );
  const subtotal = useMemo(
    () => lines.reduce((sum, l) => sum + l.qty * l.price, 0),
    [lines]
  );
  const promoLabel = promoCode ? PROMO_CODES[promoCode].label : null;
  const discount = promoCode ? subtotal * PROMO_CODES[promoCode].rate : 0;

  const value = useMemo(
    () => ({
      lines,
      isOpen,
      count,
      subtotal,
      promoCode,
      promoLabel,
      discount,
      promoError,
      favorites,
      open,
      close,
      add,
      increment,
      decrement,
      remove,
      clear,
      applyPromo,
      removePromo,
      toggleFavorite,
      isFavorite,
    }),
    [
      lines,
      isOpen,
      count,
      subtotal,
      promoCode,
      promoLabel,
      discount,
      promoError,
      favorites,
      open,
      close,
      add,
      increment,
      decrement,
      remove,
      clear,
      applyPromo,
      removePromo,
      toggleFavorite,
      isFavorite,
    ]
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used within CartProvider");
  return ctx;
}
