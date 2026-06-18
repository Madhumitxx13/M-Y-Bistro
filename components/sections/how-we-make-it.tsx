"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { timeline } from "@/lib/data";
import { SectionHeading } from "@/components/ui/section-heading";

function TimelineStep({
  step,
  index,
}: {
  step: (typeof timeline)[number];
  index: number;
}) {
  const isEven = index % 2 === 0;
  return (
    <div className="relative grid gap-6 md:grid-cols-2 md:gap-12">
      {/* Node */}
      <div className="absolute left-4 top-2 z-10 -translate-x-1/2 md:left-1/2">
        <motion.span
          initial={{ scale: 0 }}
          whileInView={{ scale: 1 }}
          viewport={{ once: true }}
          transition={{ type: "spring", stiffness: 260, damping: 18 }}
          className="flex h-9 w-9 items-center justify-center rounded-full border-4 border-sand bg-gold font-display text-sm font-bold text-cocoa shadow-luxe"
        >
          {index + 1}
        </motion.span>
      </div>

      {/* Image */}
      <motion.div
        initial={{ opacity: 0, x: isEven ? -50 : 50 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className={`pl-12 md:pl-0 ${isEven ? "md:order-1" : "md:order-2"}`}
      >
        <div className="group relative aspect-[16/11] overflow-hidden rounded-3xl shadow-glass">
          <Image
            src={step.image}
            alt={step.title}
            fill
            sizes="(max-width: 768px) 100vw, 520px"
            className="object-cover transition-transform duration-1000 group-hover:scale-110"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-cocoa/40 to-transparent" />
        </div>
      </motion.div>

      {/* Text */}
      <motion.div
        initial={{ opacity: 0, x: isEven ? 50 : -50 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
        className={`flex flex-col justify-center pl-12 md:pl-0 ${
          isEven ? "md:order-2 md:pl-8" : "md:order-1 md:items-end md:pr-8 md:text-right"
        }`}
      >
        <span className="eyebrow">Step {String(index + 1).padStart(2, "0")}</span>
        <h3 className="mt-2 font-display text-3xl font-bold text-cocoa">
          {step.title}
        </h3>
        <p className="mt-3 max-w-sm text-cocoa/75">{step.description}</p>
      </motion.div>
    </div>
  );
}

export function HowWeMakeIt() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start center", "end center"],
  });
  const lineScale = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section id="story" className="section-pad relative overflow-hidden bg-cream/70">
      <div className="container">
        <SectionHeading
          eyebrow="How We Make It"
          title="From Soil to Service"
          description="Every dish travels six deliberate steps — a ritual of craft passed between hands, fire, and time."
        />

        <div ref={ref} className="relative mt-20">
          {/* Spine */}
          <div className="absolute left-4 top-0 h-full w-0.5 bg-clay/20 md:left-1/2 md:-translate-x-1/2">
            <motion.div
              style={{ scaleY: lineScale }}
              className="h-full w-full origin-top bg-gradient-to-b from-gold via-clay to-teal"
            />
          </div>

          <div className="space-y-16 md:space-y-24">
            {timeline.map((step, i) => (
              <TimelineStep key={step.title} step={step} index={i} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
