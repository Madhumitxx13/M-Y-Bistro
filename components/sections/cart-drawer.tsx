"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { Clock, Minus, Plus, ShoppingBag, Tag, Trash2, X } from "lucide-react";
import { useCart } from "@/lib/cart-context";
import { menuItems } from "@/lib/data";
import { formatPrice } from "@/lib/utils";
import { LiquidButton } from "@/components/ui/liquid-button";

export function CartDrawer() {
  const {
    isOpen,
    close,
    lines,
    increment,
    decrement,
    remove,
    subtotal,
    clear,
    promoCode,
    promoLabel,
    discount,
    promoError,
    applyPromo,
    removePromo,
    add,
  } = useCart();
  const [promoInput, setPromoInput] = useState("");

  const crossSell = useMemo(() => {
    const inCart = new Set(lines.map((l) => l.id));
    return menuItems
      .filter((i) => !inCart.has(i.id) && (i.bestSeller || i.chefPick))
      .slice(0, 3);
  }, [lines]);

  const estimatedPrep = lines.length
    ? Math.max(...lines.map((l) => menuItems.find((m) => m.id === l.id)?.prepTime ?? 15))
    : 0;

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={close}
            className="fixed inset-0 z-[60] bg-charcoal/40 backdrop-blur-sm"
          />
          <motion.aside
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", stiffness: 320, damping: 36 }}
            className="fixed inset-y-0 right-0 z-[70] flex w-full max-w-md flex-col bg-cream shadow-luxe"
            role="dialog"
            aria-label="Shopping cart"
          >
            <div className="flex items-center justify-between border-b border-taupe/15 p-6">
              <div className="flex items-center gap-2">
                <ShoppingBag className="h-5 w-5 text-charcoal" />
                <h2 className="font-display text-xl font-bold text-charcoal">
                  Your Order
                </h2>
              </div>
              <button
                onClick={close}
                aria-label="Close cart"
                className="flex h-10 w-10 items-center justify-center rounded-full text-charcoal transition-colors hover:bg-taupe/15"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-6">
              {lines.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center text-center">
                  <ShoppingBag className="h-14 w-14 text-taupe/40" />
                  <p className="mt-4 font-display text-lg text-charcoal">
                    Your cart is empty
                  </p>
                  <p className="mt-1 text-sm text-charcoal/60">
                    Add some signature dishes to get started.
                  </p>
                  <LiquidButton
                    variant="outline"
                    size="sm"
                    className="mt-6"
                    onClick={close}
                  >
                    Browse Menu
                  </LiquidButton>
                </div>
              ) : (
                <>
                  {estimatedPrep > 0 && (
                    <div className="mb-4 flex items-center gap-2 rounded-xl bg-champagne/60 px-3.5 py-2.5 text-sm font-medium text-charcoal">
                      <Clock className="h-4 w-4 text-wine" /> Estimated prep time:{" "}
                      ~{estimatedPrep} min
                    </div>
                  )}
                  <ul className="space-y-4">
                    <AnimatePresence initial={false}>
                      {lines.map((l) => (
                        <motion.li
                          key={l.id}
                          layout
                          initial={{ opacity: 0, x: 30 }}
                          animate={{ opacity: 1, x: 0 }}
                          exit={{ opacity: 0, x: 30 }}
                          className="flex gap-4 rounded-2xl bg-white p-3 shadow-glass"
                        >
                          <div className="relative h-20 w-20 flex-shrink-0 overflow-hidden rounded-xl">
                            <Image
                              src={l.image}
                              alt={l.name}
                              fill
                              sizes="80px"
                              className="object-cover"
                            />
                          </div>
                          <div className="flex flex-1 flex-col">
                            <div className="flex items-start justify-between gap-2">
                              <p className="font-display font-semibold text-charcoal">
                                {l.name}
                              </p>
                              <button
                                onClick={() => remove(l.id)}
                                aria-label={`Remove ${l.name}`}
                                className="text-taupe transition-colors hover:text-wine"
                              >
                                <Trash2 className="h-4 w-4" />
                              </button>
                            </div>
                            <p className="text-sm text-taupe">
                              {formatPrice(l.price)}
                            </p>
                            <div className="mt-auto flex items-center justify-between">
                              <div className="flex items-center gap-2 rounded-full bg-cream px-1.5 py-1">
                                <button
                                  onClick={() => decrement(l.id)}
                                  aria-label="Decrease quantity"
                                  className="flex h-7 w-7 items-center justify-center rounded-full bg-white text-charcoal hover:bg-wine hover:text-cream"
                                >
                                  <Minus className="h-3.5 w-3.5" />
                                </button>
                                <span className="w-5 text-center font-semibold tabular-nums text-charcoal">
                                  {l.qty}
                                </span>
                                <button
                                  onClick={() => increment(l.id)}
                                  aria-label="Increase quantity"
                                  className="flex h-7 w-7 items-center justify-center rounded-full bg-gold text-charcoal hover:bg-wine hover:text-cream"
                                >
                                  <Plus className="h-3.5 w-3.5" />
                                </button>
                              </div>
                              <span className="font-display font-bold text-charcoal tabular-nums">
                                {formatPrice(l.price * l.qty)}
                              </span>
                            </div>
                          </div>
                        </motion.li>
                      ))}
                    </AnimatePresence>
                  </ul>

                  {crossSell.length > 0 && (
                    <div className="mt-6">
                      <p className="text-sm font-semibold uppercase tracking-wider text-taupe">
                        You might also like
                      </p>
                      <div className="mt-3 space-y-2">
                        {crossSell.map((item) => (
                          <div
                            key={item.id}
                            className="flex items-center gap-3 rounded-xl bg-white p-2.5 shadow-glass"
                          >
                            <div className="relative h-12 w-12 flex-shrink-0 overflow-hidden rounded-lg">
                              <Image
                                src={item.image}
                                alt={item.name}
                                fill
                                sizes="48px"
                                className="object-cover"
                              />
                            </div>
                            <div className="min-w-0 flex-1">
                              <p className="truncate text-sm font-medium text-charcoal">
                                {item.name}
                              </p>
                              <p className="text-xs text-taupe">{formatPrice(item.price)}</p>
                            </div>
                            <button
                              onClick={() =>
                                add({
                                  id: item.id,
                                  name: item.name,
                                  price: item.price,
                                  image: item.image,
                                })
                              }
                              aria-label={`Add ${item.name}`}
                              className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full bg-gold text-charcoal hover:bg-wine hover:text-cream"
                            >
                              <Plus className="h-4 w-4" />
                            </button>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </>
              )}
            </div>

            {lines.length > 0 && (
              <div className="border-t border-taupe/15 bg-white/60 p-6">
                {promoCode ? (
                  <div className="mb-3 flex items-center justify-between rounded-xl bg-champagne/70 px-3.5 py-2.5 text-sm">
                    <span className="flex items-center gap-2 font-medium text-charcoal">
                      <Tag className="h-4 w-4 text-wine" /> {promoLabel}
                    </span>
                    <button
                      onClick={removePromo}
                      className="text-taupe underline hover:text-wine"
                    >
                      Remove
                    </button>
                  </div>
                ) : (
                  <div className="mb-3">
                    <div className="flex gap-2">
                      <input
                        value={promoInput}
                        onChange={(e) => setPromoInput(e.target.value)}
                        placeholder="Promo code"
                        aria-label="Promo code"
                        className="min-w-0 flex-1 rounded-xl border border-charcoal/15 bg-white px-3.5 py-2.5 text-sm text-charcoal placeholder:text-taupe focus:border-gold focus:outline-none focus:ring-2 focus:ring-gold/40"
                      />
                      <button
                        onClick={() => applyPromo(promoInput)}
                        className="rounded-xl bg-charcoal px-4 py-2.5 text-sm font-semibold text-cream hover:bg-wine"
                      >
                        Apply
                      </button>
                    </div>
                    {promoError && (
                      <p className="mt-1.5 text-sm text-wine">{promoError}</p>
                    )}
                  </div>
                )}

                {discount > 0 && (
                  <div className="mb-2 flex items-center justify-between text-sm text-wine">
                    <span>Discount</span>
                    <span className="tabular-nums">-{formatPrice(discount)}</span>
                  </div>
                )}

                <div className="flex items-center justify-between">
                  <span className="font-display text-lg font-semibold text-charcoal">
                    Subtotal
                  </span>
                  <span className="font-display text-2xl font-bold text-charcoal tabular-nums">
                    {formatPrice(subtotal - discount)}
                  </span>
                </div>
                <p className="mt-1 text-xs text-charcoal/60">
                  Taxes &amp; service charge calculated at checkout.
                </p>
                <LiquidButton asChild className="mt-4 w-full" size="lg">
                  <Link href="/checkout" onClick={close}>
                    Proceed to Checkout
                  </Link>
                </LiquidButton>
                <button
                  onClick={clear}
                  className="mt-3 w-full text-sm text-taupe transition-colors hover:text-charcoal"
                >
                  Clear cart
                </button>
              </div>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
