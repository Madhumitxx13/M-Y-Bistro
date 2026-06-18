"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  BookOpen,
  CalendarDays,
  Home,
  Menu as MenuIcon,
  ShoppingBag,
  UtensilsCrossed,
  Wheat,
  X,
} from "lucide-react";
import { ExpandableTabs, type Tab } from "@/components/ui/expandable-tabs";
import { LiquidButton } from "@/components/ui/liquid-button";
import { useCart } from "@/lib/cart-context";
import { cn } from "@/lib/utils";

const tabs: Tab[] = [
  { title: "Home", icon: Home, href: "#home" },
  { title: "Menu", icon: UtensilsCrossed, href: "#dishes" },
  { title: "Ingredients", icon: Wheat, href: "#ingredients" },
  { title: "Our Story", icon: BookOpen, href: "#story" },
  { title: "Order", icon: ShoppingBag, href: "#order" },
  { title: "Reserve", icon: CalendarDays, href: "#reserve" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const { count, open } = useCart();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Scroll-spy: highlight the nav tab for the section currently in view.
  useEffect(() => {
    const sections = tabs
      .map((tab) => document.querySelector(tab.href))
      .filter((el): el is Element => !!el);

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) {
          const index = sections.indexOf(visible.target);
          if (index !== -1) setActiveIndex(index);
        }
      },
      { rootMargin: "-30% 0px -55% 0px", threshold: [0, 0.25, 0.5, 0.75, 1] }
    );

    sections.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className="fixed inset-x-0 top-0 z-50 flex justify-center px-4 pt-4"
    >
      <nav
        className={cn(
          "flex w-full max-w-6xl items-center justify-between gap-4 rounded-full px-5 py-3 transition-all duration-500",
          scrolled
            ? "glass shadow-glass"
            : "border border-white/20 bg-charcoal/20 backdrop-blur-md"
        )}
      >
        <a
          href="#home"
          className={cn(
            "flex items-center gap-2.5 pl-1",
            scrolled ? "text-charcoal" : "text-cream"
          )}
        >
          <span className="flex h-10 w-10 items-center justify-center rounded-full bg-gold font-display text-sm font-bold text-charcoal">
            M&Y
          </span>
          <span className="hidden font-display text-xl font-semibold tracking-tight sm:block">
            Bistro
          </span>
        </a>

        <div className="hidden lg:block">
          <ExpandableTabs tabs={tabs} activeIndex={activeIndex} />
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={open}
            aria-label={`Open cart${count > 0 ? `, ${count} items` : ""}`}
            className={cn(
              "relative flex h-12 w-12 items-center justify-center rounded-full transition-colors",
              scrolled
                ? "text-charcoal hover:bg-white/50"
                : "text-cream hover:bg-white/15"
            )}
          >
            <ShoppingBag className="h-5 w-5" />
            {count > 0 && (
              <span className="absolute -right-0.5 -top-0.5 flex h-5 min-w-5 items-center justify-center rounded-full bg-gold px-1 text-[11px] font-bold text-charcoal">
                {count}
              </span>
            )}
          </button>

          <LiquidButton asChild size="sm" className="hidden sm:inline-flex">
            <a href="#reserve">Reserve</a>
          </LiquidButton>

          {/* Mobile hamburger */}
          <button
            onClick={() => setMobileOpen(true)}
            aria-label="Open menu"
            aria-expanded={mobileOpen}
            className={cn(
              "flex h-12 w-12 items-center justify-center rounded-full transition-colors lg:hidden",
              scrolled
                ? "text-charcoal hover:bg-white/50"
                : "text-cream hover:bg-white/15"
            )}
          >
            <MenuIcon className="h-6 w-6" />
          </button>
        </div>
      </nav>

      {/* Mobile menu overlay */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileOpen(false)}
              className="fixed inset-0 z-40 bg-charcoal/50 backdrop-blur-sm lg:hidden"
            />
            <motion.div
              initial={{ opacity: 0, y: -16, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -16, scale: 0.98 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="absolute left-4 right-4 top-4 z-50 rounded-3xl bg-cream p-5 shadow-luxe lg:hidden"
            >
              <div className="mb-4 flex items-center justify-between">
                <span className="flex items-center gap-2.5">
                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-gold font-display text-sm font-bold text-charcoal">
                    M&Y
                  </span>
                  <span className="font-display text-xl font-semibold text-charcoal">
                    Bistro
                  </span>
                </span>
                <button
                  onClick={() => setMobileOpen(false)}
                  aria-label="Close menu"
                  className="flex h-11 w-11 items-center justify-center rounded-full text-charcoal hover:bg-charcoal/10"
                >
                  <X className="h-6 w-6" />
                </button>
              </div>

              <nav className="grid gap-1">
                {tabs.map((tab) => {
                  const Icon = tab.icon;
                  return (
                    <a
                      key={tab.title}
                      href={tab.href}
                      onClick={() => setMobileOpen(false)}
                      className="flex items-center gap-3.5 rounded-2xl px-4 py-3.5 text-lg font-medium text-charcoal transition-colors hover:bg-champagne"
                    >
                      <Icon className="h-5 w-5 text-wine" />
                      {tab.title}
                    </a>
                  );
                })}
              </nav>

              <LiquidButton asChild size="lg" className="mt-4 w-full">
                <a href="#reserve" onClick={() => setMobileOpen(false)}>
                  Reserve a Table
                </a>
              </LiquidButton>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
