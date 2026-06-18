"use client";

import { useRef } from "react";
import Image from "next/image";
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useSpring,
} from "framer-motion";
import { Sparkles } from "lucide-react";
import { ingredients, type Ingredient } from "@/lib/data";
import { SectionHeading } from "@/components/ui/section-heading";
import { staggerContainer, staggerItem } from "@/components/ui/reveal";

function TiltCard({ item }: { item: Ingredient }) {
  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const rotateX = useSpring(useMotionValue(0), { stiffness: 200, damping: 18 });
  const rotateY = useSpring(useMotionValue(0), { stiffness: 200, damping: 18 });

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = ref.current?.getBoundingClientRect();
    if (!rect) return;
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    rotateY.set((px - 0.5) * 16);
    rotateX.set((0.5 - py) * 16);
    x.set(px * 100);
    y.set(py * 100);
  };

  const reset = () => {
    rotateX.set(0);
    rotateY.set(0);
  };

  const glare = useMotionTemplate`radial-gradient(circle at ${x}% ${y}%, rgba(255,255,255,0.5), transparent 55%)`;

  return (
    <motion.div variants={staggerItem} style={{ perspective: 900 }}>
      <motion.div
        ref={ref}
        onMouseMove={handleMove}
        onMouseLeave={reset}
        style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
        className="group relative overflow-hidden rounded-3xl bg-cream shadow-glass transition-shadow duration-500 hover:shadow-lift"
      >
        {/* Image (1:1) */}
        <div className="relative aspect-square overflow-hidden">
          <Image
            src={item.image}
            alt={item.name}
            fill
            sizes="(max-width: 768px) 50vw, 380px"
            className="object-cover transition-transform duration-700 group-hover:scale-105"
          />
          <motion.div
            style={{ background: glare }}
            className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-cocoa/70 via-cocoa/10 to-transparent" />
          <span className="absolute left-4 top-4 rounded-full bg-white/85 px-3 py-1.5 text-sm font-semibold text-charcoal backdrop-blur">
            {item.flag} {item.origin}
          </span>

          {/* Hover-reveal contribution */}
          <div className="absolute inset-x-4 bottom-4 translate-y-3 opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-gold px-3.5 py-1.5 text-sm font-semibold text-charcoal">
              <Sparkles className="h-4 w-4" />
              {item.contribution}
            </span>
          </div>
        </div>

        <div className="p-5">
          <h3 className="font-display text-2xl font-bold text-charcoal">
            {item.name}
          </h3>
          <p className="mt-1.5 text-base leading-relaxed text-charcoal/70">
            {item.description}
          </p>
        </div>
      </motion.div>
    </motion.div>
  );
}

export function Ingredients() {
  return (
    <section
      id="ingredients"
      className="section-pad relative overflow-hidden bg-sage/40"
    >
      <div className="container">
        <SectionHeading
          eyebrow="Ingredients Showcase"
          title="Sourced From the World's Finest"
          description="We travel the globe so every bite carries the integrity of its origin — from Périgord truffles to San Marzano tomatoes."
        />

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
        >
          {ingredients.map((item) => (
            <TiltCard key={item.id} item={item} />
          ))}
        </motion.div>
      </div>
    </section>
  );
}
