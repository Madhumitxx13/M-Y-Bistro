"use client";

import { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, Star, UtensilsCrossed } from "lucide-react";
import { LiquidButton } from "@/components/ui/liquid-button";
import { cn } from "@/lib/utils";

type Slide = {
  src: string;
  alt: string;
  kicker: string;
};

const slides: Slide[] = [
  {
    src: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&q=80&w=1920",
    alt: "Luxury fine-dining table with wine, truffle pasta and fine plating",
    kicker: "Fine Dining, Reimagined",
  },
  {
    src: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&q=80&w=1920",
    alt: "Warm candlelit dining room interior",
    kicker: "Warm, Cinematic Atmosphere",
  },
  {
    src: "https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&q=80&w=1920",
    alt: "Chef plating a gourmet dish with precision",
    kicker: "Michelin-Inspired Craft",
  },
  {
    src: "https://images.unsplash.com/photo-1551538827-9c037cb4f32a?auto=format&fit=crop&q=80&w=1920",
    alt: "Artisan cocktail on a marble bar",
    kicker: "Hand-Crafted Cocktails",
  },
  {
    src: "https://images.unsplash.com/photo-1600891964092-4316c288032e?auto=format&fit=crop&q=80&w=1920",
    alt: "Dry-aged steak presentation",
    kicker: "Prime Cuts & Bold Flavor",
  },
];

const AUTOPLAY = 5500;

export function Hero() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  const go = useCallback(
    (dir: number) => setIndex((p) => (p + dir + slides.length) % slides.length),
    []
  );

  useEffect(() => {
    if (paused) return;
    const t = setInterval(() => go(1), AUTOPLAY);
    return () => clearInterval(t);
  }, [paused, go]);

  return (
    <section
      id="home"
      aria-roledescription="carousel"
      aria-label="M&Y Bistro highlights"
      className="relative flex min-h-[92vh] items-center overflow-hidden"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {/* Slides */}
      <div className="absolute inset-0">
        <AnimatePresence mode="sync">
          <motion.div
            key={index}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.2, ease: "easeInOut" }}
            className="absolute inset-0"
          >
            <Image
              src={slides[index].src}
              alt={slides[index].alt}
              fill
              priority={index === 0}
              sizes="100vw"
              className="origin-center scale-105 animate-ken-burns object-cover"
            />
          </motion.div>
        </AnimatePresence>
        {/* Luxury overlay for legibility */}
        <div className="absolute inset-0 bg-gradient-to-r from-charcoal/85 via-charcoal/60 to-burgundy/40" />
        <div className="absolute inset-0 bg-gradient-to-t from-charcoal/80 via-transparent to-charcoal/30" />
      </div>

      {/* Content */}
      <div className="container relative z-10 pt-28 pb-24 md:pt-32">
        <div className="max-w-3xl">
          <AnimatePresence mode="wait">
            <motion.span
              key={slides[index].kicker}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2.5 text-sm font-semibold uppercase tracking-[0.32em] text-gold"
            >
              <Star className="h-4 w-4 fill-gold text-gold" />
              {slides[index].kicker}
            </motion.span>
          </AnimatePresence>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="mt-6 text-balance text-[2.75rem] font-bold leading-[1.04] text-cream sm:text-6xl md:text-7xl lg:text-[5rem]"
          >
            Where French Elegance Meets{" "}
            <span className="gradient-gold">Italian Passion</span> &amp; American
            Comfort
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="mt-7 max-w-2xl text-lg text-cream/85 md:text-xl"
          >
            Handcrafted dishes made from fresh ingredients, inspired by Parisian
            cafés, Tuscan kitchens, and classic American dining.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="mt-10 flex flex-wrap items-center gap-4"
          >
            <LiquidButton asChild size="lg">
              <a href="#dishes">
                <UtensilsCrossed className="h-5 w-5" />
                Explore Menu
              </a>
            </LiquidButton>
            <LiquidButton asChild variant="dark" size="lg">
              <a href="#order">Order Now</a>
            </LiquidButton>
            <LiquidButton asChild variant="dark" size="lg">
              <a href="#reserve">Reserve Table</a>
            </LiquidButton>
          </motion.div>

          {/* Rating */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5, duration: 0.8 }}
            className="mt-10 flex items-center gap-3"
          >
            <div className="flex items-center gap-1 text-gold">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className="h-5 w-5 fill-current" />
              ))}
            </div>
            <span className="text-base font-medium text-cream/85">
              Rated 4.9 by 2,400+ guests
            </span>
          </motion.div>
        </div>
      </div>

      {/* Controls */}
      <div className="absolute inset-x-0 bottom-7 z-20">
        <div className="container flex items-center justify-between">
          {/* Dots */}
          <div className="flex items-center gap-2.5" role="tablist" aria-label="Choose slide">
            {slides.map((s, i) => (
              <button
                key={s.kicker}
                onClick={() => setIndex(i)}
                role="tab"
                aria-selected={i === index}
                aria-label={`Show slide ${i + 1}: ${s.kicker}`}
                className={cn(
                  "h-2.5 rounded-full transition-all duration-500",
                  i === index ? "w-10 bg-gold" : "w-2.5 bg-cream/50 hover:bg-cream/80"
                )}
              />
            ))}
          </div>

          {/* Arrows */}
          <div className="hidden items-center gap-2 sm:flex">
            <button
              onClick={() => go(-1)}
              aria-label="Previous slide"
              className="flex h-12 w-12 items-center justify-center rounded-full border border-cream/30 bg-charcoal/30 text-cream backdrop-blur transition-colors hover:bg-gold hover:text-charcoal focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              onClick={() => go(1)}
              aria-label="Next slide"
              className="flex h-12 w-12 items-center justify-center rounded-full border border-cream/30 bg-charcoal/30 text-cream backdrop-blur transition-colors hover:bg-gold hover:text-charcoal focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
