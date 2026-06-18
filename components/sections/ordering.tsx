"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { useOnClickOutside } from "usehooks-ts";
import {
  Award,
  Clock,
  Flame,
  Heart,
  History,
  Leaf,
  Minus,
  Plus,
  Search,
  ShoppingBag,
  Sparkles,
  Tag,
  TrendingUp,
  Wheat,
  X,
} from "lucide-react";
import { menuCategories, menuItems, type MenuItem } from "@/lib/data";
import { useCart } from "@/lib/cart-context";
import { formatPrice, cn } from "@/lib/utils";
import { SectionHeading } from "@/components/ui/section-heading";
import { LiquidButton } from "@/components/ui/liquid-button";
import { Rating } from "@/components/ui/rating";
import { Modal } from "@/components/ui/modal";

type SortKey = "popular" | "price-asc" | "price-desc" | "rating";

const RECENT_KEY = "myb-recent-searches";

const dietaryIcon = { Vegetarian: Leaf, Vegan: Leaf, "Gluten-Free": Wheat, Spicy: Flame } as const;

function DietaryIcons({ dietary }: { dietary: MenuItem["dietary"] }) {
  if (dietary.length === 0) return null;
  return (
    <div className="flex items-center gap-1.5">
      {dietary.map((tag) => {
        const Icon = dietaryIcon[tag];
        return (
          <span
            key={tag}
            title={tag}
            aria-label={tag}
            className="flex h-6 w-6 items-center justify-center rounded-full bg-champagne text-wine"
          >
            <Icon className="h-3.5 w-3.5" />
          </span>
        );
      })}
    </div>
  );
}

function FavoriteButton({ id, name }: { id: string; name: string }) {
  const { toggleFavorite, isFavorite } = useCart();
  const active = isFavorite(id);
  return (
    <button
      onClick={(e) => {
        e.stopPropagation();
        toggleFavorite(id);
      }}
      aria-label={active ? `Remove ${name} from favorites` : `Add ${name} to favorites`}
      aria-pressed={active}
      className={cn(
        "flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full transition-colors",
        active ? "bg-wine text-cream" : "bg-white/80 text-charcoal hover:bg-white"
      )}
    >
      <Heart className={cn("h-4 w-4", active && "fill-current")} />
    </button>
  );
}

export function Ordering() {
  const [category, setCategory] = useState<string>("All");
  const [query, setQuery] = useState("");
  const [focused, setFocused] = useState(false);
  const [sort, setSort] = useState<SortKey>("popular");
  const [chefOnly, setChefOnly] = useState(false);
  const [bestOnly, setBestOnly] = useState(false);
  const [recent, setRecent] = useState<string[]>([]);
  const [quickView, setQuickView] = useState<MenuItem | null>(null);
  const searchRef = useRef<HTMLDivElement>(null);
  const { add, lines, increment, decrement, subtotal, count, open } = useCart();

  useOnClickOutside(searchRef as React.RefObject<HTMLElement>, () =>
    setFocused(false)
  );

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(RECENT_KEY);
      if (raw) setRecent(JSON.parse(raw));
    } catch {
      // ignore
    }
  }, []);

  const commitSearch = (term: string) => {
    const trimmed = term.trim();
    if (!trimmed) return;
    setRecent((prev) => {
      const next = [trimmed, ...prev.filter((r) => r.toLowerCase() !== trimmed.toLowerCase())].slice(0, 5);
      window.localStorage.setItem(RECENT_KEY, JSON.stringify(next));
      return next;
    });
  };

  const clearRecent = () => {
    setRecent([]);
    window.localStorage.removeItem(RECENT_KEY);
  };

  const filtered = useMemo(() => {
    const q = query.toLowerCase().trim();
    let result = menuItems.filter((item) => {
      const inCat = category === "All" || item.category === category;
      const matchQuery =
        q === "" ||
        item.name.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q) ||
        (item.tag?.toLowerCase().includes(q) ?? false) ||
        item.dietary.some((d) => d.toLowerCase().includes(q)) ||
        (q === "chef" && item.chefPick) ||
        (q === "best seller" && item.bestSeller);
      const matchChef = !chefOnly || item.chefPick;
      const matchBest = !bestOnly || item.bestSeller;
      return inCat && matchQuery && matchChef && matchBest;
    });

    result = [...result].sort((a, b) => {
      if (sort === "price-asc") return a.price - b.price;
      if (sort === "price-desc") return b.price - a.price;
      if (sort === "rating") return b.rating - a.rating;
      return b.reviewCount - a.reviewCount; // popular
    });

    return result;
  }, [category, query, chefOnly, bestOnly, sort]);

  // Instant search suggestions (names + categories)
  const suggestions = useMemo(() => {
    const q = query.toLowerCase().trim();
    if (q === "") return [];
    const cat = menuCategories
      .filter((c) => c.toLowerCase().includes(q))
      .map((c) => ({ type: "category" as const, label: c }));
    const items = menuItems
      .filter(
        (i) =>
          i.name.toLowerCase().includes(q) ||
          i.description.toLowerCase().includes(q) ||
          (i.tag?.toLowerCase().includes(q) ?? false) ||
          i.dietary.some((d) => d.toLowerCase().includes(q))
      )
      .slice(0, 5)
      .map((i) => ({ type: "item" as const, label: i.name, category: i.category }));
    return [...cat, ...items].slice(0, 6);
  }, [query]);

  const qtyFor = (id: string) => lines.find((l) => l.id === id)?.qty ?? 0;

  const resetFilters = () => {
    setQuery("");
    setCategory("All");
    setChefOnly(false);
    setBestOnly(false);
  };

  return (
    <section
      id="order"
      className="section-pad relative overflow-hidden bg-champagne/50"
    >
      <div className="container">
        <SectionHeading
          eyebrow="Online Ordering"
          title="Bring the Bistro Home"
          description="Browse the full menu, build your order, and we'll have it crafted to perfection."
        />

        <div className="mt-14 grid gap-8 lg:grid-cols-[1fr_380px]">
          {/* Menu column */}
          <div>
            {/* Search + suggestions */}
            <div ref={searchRef} className="relative z-30 mb-5">
              <Search className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-wine" />
              <input
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setFocused(true);
                }}
                onFocus={() => setFocused(true)}
                onKeyDown={(e) => e.key === "Enter" && commitSearch(query)}
                onBlur={() => commitSearch(query)}
                aria-label="Search the menu by name, category, ingredient, or dietary tag"
                placeholder="Search dishes, categories, dietary tags…"
                className="w-full rounded-2xl border border-charcoal/15 bg-white py-4 pl-12 pr-11 text-lg text-charcoal placeholder:text-taupe focus:border-gold focus:outline-none focus:ring-2 focus:ring-gold/40"
              />
              {query && (
                <button
                  onClick={() => setQuery("")}
                  aria-label="Clear search"
                  className="absolute right-3 top-1/2 flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-full text-taupe hover:bg-charcoal/10"
                >
                  <X className="h-4 w-4" />
                </button>
              )}

              <AnimatePresence>
                {focused && (suggestions.length > 0 || (query === "" && recent.length > 0)) && (
                  <motion.div
                    initial={{ opacity: 0, y: -8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.18 }}
                    className="absolute inset-x-0 top-full z-40 mt-2 overflow-hidden rounded-2xl border border-charcoal/10 bg-white shadow-luxe"
                  >
                    {query === "" && recent.length > 0 && (
                      <div className="border-b border-charcoal/10 px-4 py-2.5">
                        <div className="flex items-center justify-between">
                          <span className="text-xs font-semibold uppercase tracking-wider text-taupe">
                            Recent searches
                          </span>
                          <button
                            onClick={clearRecent}
                            className="text-xs text-taupe underline hover:text-wine"
                          >
                            Clear
                          </button>
                        </div>
                        <ul className="mt-1">
                          {recent.map((r) => (
                            <li key={r}>
                              <button
                                onClick={() => {
                                  setQuery(r);
                                  setFocused(false);
                                }}
                                className="flex w-full items-center gap-3 rounded-lg px-2 py-2 text-left hover:bg-champagne/60"
                              >
                                <History className="h-4 w-4 text-taupe" />
                                <span className="text-base text-charcoal">{r}</span>
                              </button>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                    {suggestions.length > 0 && (
                      <ul>
                        {suggestions.map((s) => (
                          <li key={`${s.type}-${s.label}`}>
                            <button
                              onClick={() => {
                                if (s.type === "category") {
                                  setCategory(s.label);
                                  setQuery("");
                                } else {
                                  setQuery(s.label);
                                  commitSearch(s.label);
                                }
                                setFocused(false);
                              }}
                              className="flex w-full items-center gap-3 px-4 py-3 text-left transition-colors hover:bg-champagne/60"
                            >
                              {s.type === "category" ? (
                                <Tag className="h-4 w-4 text-wine" />
                              ) : (
                                <Search className="h-4 w-4 text-taupe" />
                              )}
                              <span className="text-base font-medium text-charcoal">
                                {s.label}
                              </span>
                              <span className="ml-auto text-xs uppercase tracking-wider text-taupe">
                                {s.type === "category" ? "Category" : s.category}
                              </span>
                            </button>
                          </li>
                        ))}
                      </ul>
                    )}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Category filters */}
            <div className="no-scrollbar mb-3 flex gap-2 overflow-x-auto pb-1">
              {["All", ...menuCategories].map((cat) => (
                <button
                  key={cat}
                  onClick={() => setCategory(cat)}
                  aria-pressed={category === cat}
                  className={cn(
                    "whitespace-nowrap rounded-full px-5 py-2.5 text-base font-medium transition-all duration-300",
                    category === cat
                      ? "bg-charcoal text-cream shadow-glass"
                      : "bg-white/70 text-charcoal hover:bg-white"
                  )}
                >
                  {cat}
                </button>
              ))}
            </div>

            {/* Quick filters + sort */}
            <div className="mb-7 flex flex-wrap items-center gap-2">
              <button
                onClick={() => setChefOnly((v) => !v)}
                aria-pressed={chefOnly}
                className={cn(
                  "flex items-center gap-1.5 whitespace-nowrap rounded-full px-4 py-2 text-sm font-medium transition-all",
                  chefOnly ? "bg-wine text-cream" : "bg-white/70 text-charcoal hover:bg-white"
                )}
              >
                <Sparkles className="h-3.5 w-3.5" /> Chef Picks
              </button>
              <button
                onClick={() => setBestOnly((v) => !v)}
                aria-pressed={bestOnly}
                className={cn(
                  "flex items-center gap-1.5 whitespace-nowrap rounded-full px-4 py-2 text-sm font-medium transition-all",
                  bestOnly ? "bg-wine text-cream" : "bg-white/70 text-charcoal hover:bg-white"
                )}
              >
                <TrendingUp className="h-3.5 w-3.5" /> Best Sellers
              </button>
              <select
                value={sort}
                onChange={(e) => setSort(e.target.value as SortKey)}
                aria-label="Sort menu items"
                className="ml-auto rounded-full bg-white/70 px-4 py-2 text-sm font-medium text-charcoal focus:outline-none focus:ring-2 focus:ring-gold/40"
              >
                <option value="popular">Sort: Popular</option>
                <option value="rating">Sort: Rating</option>
                <option value="price-asc">Sort: Price (Low to High)</option>
                <option value="price-desc">Sort: Price (High to Low)</option>
              </select>
            </div>

            {/* Items grid */}
            <motion.div layout className="grid gap-4 sm:grid-cols-2" aria-live="polite">
              <AnimatePresence mode="popLayout">
                {filtered.map((item) => {
                  const qty = qtyFor(item.id);
                  return (
                    <motion.div
                      key={item.id}
                      layout
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.95 }}
                      transition={{ duration: 0.3 }}
                      className="group relative flex gap-4 rounded-2xl bg-white p-3.5 shadow-glass transition-all duration-300 hover:-translate-y-1 hover:shadow-luxe"
                    >
                      <button
                        onClick={() => setQuickView(item)}
                        className="relative h-28 w-28 flex-shrink-0 overflow-hidden rounded-xl"
                        aria-label={`Quick view ${item.name}`}
                      >
                        <Image
                          src={item.image}
                          alt={item.name}
                          fill
                          sizes="112px"
                          className="object-cover transition-transform duration-500 group-hover:scale-110"
                        />
                        {(item.chefPick || item.bestSeller) && (
                          <span className="absolute left-1.5 top-1.5 flex items-center gap-1 rounded-full bg-gold/95 px-2 py-0.5 text-[10px] font-bold uppercase text-charcoal">
                            {item.chefPick ? <Sparkles className="h-3 w-3" /> : <Award className="h-3 w-3" />}
                          </span>
                        )}
                      </button>
                      <div className="flex min-w-0 flex-1 flex-col">
                        <div className="flex items-start justify-between gap-2">
                          <h4 className="font-display text-lg font-semibold leading-tight text-charcoal">
                            {item.name}
                          </h4>
                          <FavoriteButton id={item.id} name={item.name} />
                        </div>
                        <div className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1">
                          <Rating value={item.rating} />
                          <span className="flex items-center gap-1 text-xs text-taupe">
                            <Clock className="h-3.5 w-3.5" /> {item.prepTime} min
                          </span>
                          <DietaryIcons dietary={item.dietary} />
                        </div>
                        <p className="mt-1 line-clamp-2 text-sm text-charcoal/65">
                          {item.description}
                        </p>
                        <div className="mt-auto flex items-center justify-between pt-2">
                          <span className="font-display text-lg font-bold text-charcoal">
                            {formatPrice(item.price)}
                          </span>
                          {qty === 0 ? (
                            <button
                              onClick={() =>
                                add({
                                  id: item.id,
                                  name: item.name,
                                  price: item.price,
                                  image: item.image,
                                })
                              }
                              className="flex items-center gap-1 rounded-full bg-gold px-4 py-2 text-sm font-semibold text-charcoal transition-colors hover:bg-wine hover:text-cream"
                            >
                              <Plus className="h-4 w-4" /> Add
                            </button>
                          ) : (
                            <div className="flex items-center gap-2 rounded-full bg-champagne px-1.5 py-1">
                              <button
                                onClick={() => decrement(item.id)}
                                aria-label={`Remove one ${item.name}`}
                                className="flex h-7 w-7 items-center justify-center rounded-full bg-white text-charcoal hover:bg-wine hover:text-cream"
                              >
                                <Minus className="h-4 w-4" />
                              </button>
                              <span className="w-4 text-center text-base font-semibold tabular-nums text-charcoal">
                                {qty}
                              </span>
                              <button
                                onClick={() =>
                                  add({
                                    id: item.id,
                                    name: item.name,
                                    price: item.price,
                                    image: item.image,
                                  })
                                }
                                aria-label={`Add one ${item.name}`}
                                className="flex h-7 w-7 items-center justify-center rounded-full bg-gold text-charcoal hover:bg-wine hover:text-cream"
                              >
                                <Plus className="h-4 w-4" />
                              </button>
                            </div>
                          )}
                        </div>
                      </div>
                    </motion.div>
                  );
                })}
              </AnimatePresence>
            </motion.div>

            {filtered.length === 0 && (
              <div className="py-16 text-center">
                <p className="text-lg text-charcoal/70">
                  No dishes match{query ? ` "${query}"` : " your filters"}.
                </p>
                <button
                  onClick={resetFilters}
                  className="mt-3 text-sm font-semibold text-wine underline"
                >
                  Clear search & filters
                </button>
              </div>
            )}
          </div>

          {/* Order summary */}
          <aside className="lg:sticky lg:top-28 lg:h-fit">
            <div className="glass rounded-3xl p-6 shadow-glass">
              <div className="flex items-center gap-2">
                <ShoppingBag className="h-5 w-5 text-charcoal" />
                <h3 className="font-display text-2xl font-bold text-charcoal">
                  Order Summary
                </h3>
              </div>

              <div className="no-scrollbar mt-5 max-h-72 space-y-3 overflow-y-auto">
                {lines.length === 0 && (
                  <p className="py-8 text-center text-charcoal/60">
                    Your order is empty. Add something delicious.
                  </p>
                )}
                {lines.map((l) => (
                  <div key={l.id} className="flex items-center gap-3">
                    <div className="relative h-12 w-12 flex-shrink-0 overflow-hidden rounded-lg">
                      <Image src={l.image} alt={l.name} fill sizes="48px" className="object-cover" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="truncate font-medium text-charcoal">{l.name}</p>
                      <p className="text-sm text-taupe">
                        {l.qty} × {formatPrice(l.price)}
                      </p>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <button
                        onClick={() => decrement(l.id)}
                        aria-label={`Remove one ${l.name}`}
                        className="flex h-7 w-7 items-center justify-center rounded-full bg-white text-charcoal hover:bg-wine hover:text-cream"
                      >
                        <Minus className="h-3.5 w-3.5" />
                      </button>
                      <span className="w-4 text-center font-semibold tabular-nums">
                        {l.qty}
                      </span>
                      <button
                        onClick={() => increment(l.id)}
                        aria-label={`Add one ${l.name}`}
                        className="flex h-7 w-7 items-center justify-center rounded-full bg-gold text-charcoal hover:bg-wine hover:text-cream"
                      >
                        <Plus className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-5 border-t border-charcoal/15 pt-4">
                <div className="flex items-center justify-between text-charcoal/70">
                  <span>Items</span>
                  <span className="tabular-nums" aria-live="polite">{count}</span>
                </div>
                <div className="mt-2 flex items-center justify-between">
                  <span className="font-display text-xl font-semibold text-charcoal">
                    Subtotal
                  </span>
                  <span className="font-display text-3xl font-bold text-charcoal tabular-nums">
                    {formatPrice(subtotal)}
                  </span>
                </div>
                <LiquidButton
                  asChild
                  className="mt-5 w-full"
                  size="lg"
                >
                  <Link
                    href="/checkout"
                    aria-disabled={lines.length === 0}
                    onClick={(e) => lines.length === 0 && e.preventDefault()}
                    className={cn(lines.length === 0 && "pointer-events-none opacity-50")}
                  >
                    Proceed to Checkout
                  </Link>
                </LiquidButton>
              </div>
            </div>
          </aside>
        </div>
      </div>

      {/* Sticky mobile checkout bar */}
      <AnimatePresence>
        {count > 0 && (
          <motion.div
            initial={{ y: 100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 100, opacity: 0 }}
            transition={{ type: "spring", stiffness: 320, damping: 32 }}
            className="fixed inset-x-0 bottom-0 z-40 p-4 lg:hidden"
          >
            <button
              onClick={open}
              className="liquid-sheen flex w-full items-center justify-between rounded-2xl bg-charcoal px-5 py-4 text-cream shadow-luxe"
            >
              <span className="flex items-center gap-3">
                <span className="relative">
                  <ShoppingBag className="h-6 w-6" />
                  <span className="absolute -right-1.5 -top-1.5 flex h-5 min-w-5 items-center justify-center rounded-full bg-gold px-1 text-[11px] font-bold text-charcoal">
                    {count}
                  </span>
                </span>
                <span className="font-semibold">Proceed to Checkout</span>
              </span>
              <span className="font-display text-xl font-bold tabular-nums text-gold">
                {formatPrice(subtotal)}
              </span>
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Quick view modal */}
      <Modal
        open={!!quickView}
        onClose={() => setQuickView(null)}
        title={quickView?.name ?? "Quick view"}
      >
        {quickView && (
          <div>
            <div className="relative h-56 w-full sm:h-64">
              <Image
                src={quickView.image}
                alt={quickView.name}
                fill
                sizes="(max-width: 640px) 100vw, 512px"
                className="object-cover"
              />
            </div>
            <div className="p-6">
              <div className="flex items-start justify-between gap-3">
                <h3 className="font-display text-2xl font-bold text-charcoal">
                  {quickView.name}
                </h3>
                <FavoriteButton id={quickView.id} name={quickView.name} />
              </div>
              <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1.5">
                <Rating value={quickView.rating} reviewCount={quickView.reviewCount} size="md" />
                <span className="flex items-center gap-1 text-sm text-taupe">
                  <Clock className="h-4 w-4" /> {quickView.prepTime} min
                </span>
                <DietaryIcons dietary={quickView.dietary} />
              </div>
              <p className="mt-3 text-charcoal/75">{quickView.description}</p>
              <div className="mt-5 flex items-center justify-between">
                <span className="font-display text-2xl font-bold text-charcoal">
                  {formatPrice(quickView.price)}
                </span>
                <LiquidButton
                  onClick={() => {
                    add({
                      id: quickView.id,
                      name: quickView.name,
                      price: quickView.price,
                      image: quickView.image,
                    });
                    setQuickView(null);
                  }}
                >
                  <Plus className="h-4 w-4" /> Add to Cart
                </LiquidButton>
              </div>
            </div>
          </div>
        )}
      </Modal>
    </section>
  );
}
