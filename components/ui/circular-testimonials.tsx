"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight, Quote } from "lucide-react";
import type { Testimonial } from "@/lib/data";
import { cn } from "@/lib/utils";

export function CircularTestimonials({
  testimonials,
  autoplay = true,
  interval = 5200,
}: {
  testimonials: Testimonial[];
  autoplay?: boolean;
  interval?: number;
}) {
  const [active, setActive] = useState(0);
  const [direction, setDirection] = useState(1);

  const next = useCallback(() => {
    setDirection(1);
    setActive((p) => (p + 1) % testimonials.length);
  }, [testimonials.length]);

  const prev = useCallback(() => {
    setDirection(-1);
    setActive((p) => (p - 1 + testimonials.length) % testimonials.length);
  }, [testimonials.length]);

  useEffect(() => {
    if (!autoplay) return;
    const t = setInterval(next, interval);
    return () => clearInterval(t);
  }, [autoplay, interval, next]);

  // Positions for the orbiting avatars
  const positioned = useMemo(
    () =>
      testimonials.map((t, i) => {
        const total = testimonials.length;
        const angle = (i / total) * Math.PI * 2 - Math.PI / 2;
        const radius = 120;
        return {
          ...t,
          x: Math.cos(angle) * radius,
          y: Math.sin(angle) * radius,
          index: i,
        };
      }),
    [testimonials]
  );

  const current = testimonials[active];

  return (
    <div className="grid items-center gap-12 lg:grid-cols-[320px_1fr]">
      {/* Orbiting avatar ring */}
      <div className="relative mx-auto hidden h-[300px] w-[300px] lg:block">
        <div className="absolute inset-0 animate-spin-slow rounded-full border border-dashed border-clay/40" />
        <div className="absolute inset-10 rounded-full border border-clay/20" />
        <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 text-clay/70">
          <Quote className="h-8 w-8" />
        </div>
        {positioned.map((t) => {
          const isActive = t.index === active;
          return (
            <button
              key={t.name}
              onClick={() => {
                setDirection(t.index > active ? 1 : -1);
                setActive(t.index);
              }}
              aria-label={`Show review from ${t.name}`}
              className="absolute left-1/2 top-1/2"
              style={{ transform: `translate(${t.x}px, ${t.y}px)` }}
            >
              <span
                className={cn(
                  "relative -ml-7 -mt-7 block h-14 w-14 overflow-hidden rounded-full border-2 transition-all duration-500",
                  isActive
                    ? "scale-125 border-gold shadow-luxe"
                    : "border-white/70 opacity-60 hover:opacity-100"
                )}
              >
                <Image
                  src={t.image}
                  alt={t.name}
                  fill
                  sizes="56px"
                  className="object-cover"
                />
              </span>
            </button>
          );
        })}
      </div>

      {/* Quote card */}
      <div className="relative min-h-[280px]">
        <AnimatePresence mode="wait" custom={direction}>
          <motion.figure
            key={active}
            custom={direction}
            initial={{ opacity: 0, x: direction * 60, filter: "blur(6px)" }}
            animate={{ opacity: 1, x: 0, filter: "blur(0px)" }}
            exit={{ opacity: 0, x: direction * -60, filter: "blur(6px)" }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="glass rounded-3xl p-8 shadow-glass md:p-10"
          >
            <Quote className="mb-4 h-9 w-9 text-gold" />
            <blockquote className="font-display text-2xl leading-relaxed text-cocoa md:text-[1.7rem]">
              “{current.quote}”
            </blockquote>
            <figcaption className="mt-6 flex items-center gap-4">
              <span className="relative h-12 w-12 overflow-hidden rounded-full border-2 border-gold lg:hidden">
                <Image
                  src={current.image}
                  alt={current.name}
                  fill
                  sizes="48px"
                  className="object-cover"
                />
              </span>
              <span>
                <span className="block font-display text-lg font-semibold text-cocoa">
                  {current.name}
                </span>
                <span className="block text-sm font-medium uppercase tracking-wider text-clay">
                  {current.title}
                </span>
              </span>
            </figcaption>
          </motion.figure>
        </AnimatePresence>

        <div className="mt-6 flex items-center gap-3">
          <button
            onClick={prev}
            aria-label="Previous review"
            className="flex h-11 w-11 items-center justify-center rounded-full border border-clay/40 text-cocoa transition-colors hover:bg-gold hover:text-cocoa"
          >
            <ArrowLeft className="h-5 w-5" />
          </button>
          <button
            onClick={next}
            aria-label="Next review"
            className="flex h-11 w-11 items-center justify-center rounded-full border border-clay/40 text-cocoa transition-colors hover:bg-gold hover:text-cocoa"
          >
            <ArrowRight className="h-5 w-5" />
          </button>
          <div className="ml-2 flex gap-1.5">
            {testimonials.map((_, i) => (
              <span
                key={i}
                className={cn(
                  "h-1.5 rounded-full transition-all duration-500",
                  i === active ? "w-7 bg-gold" : "w-1.5 bg-clay/40"
                )}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
