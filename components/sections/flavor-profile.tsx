"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { flavorProfiles } from "@/lib/data";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/ui/reveal";
import { cn } from "@/lib/utils";

export function FlavorProfile() {
  const [active, setActive] = useState(0);
  const profile = flavorProfiles[active];

  return (
    <section className="section-pad relative overflow-hidden">
      <div className="container">
        <SectionHeading
          eyebrow="Flavor Profile"
          title="The Anatomy of Fusion"
          description="Three philosophies of flavor, measured and balanced. Hover a cuisine to feel its signature."
        />

        <div className="mt-16 grid items-center gap-12 lg:grid-cols-[1fr_1.1fr]">
          {/* Flavor wheel */}
          <Reveal className="relative mx-auto aspect-square w-full max-w-md">
            <div className="absolute inset-0 animate-spin-slow rounded-full border border-dashed border-clay/30" />
            {flavorProfiles.map((p, i) => {
              const angle = (i / flavorProfiles.length) * 360;
              const isActive = i === active;
              return (
                <button
                  key={p.cuisine}
                  onMouseEnter={() => setActive(i)}
                  onClick={() => setActive(i)}
                  className="absolute left-1/2 top-1/2"
                  style={{
                    transform: `rotate(${angle}deg) translateY(-42%) rotate(-${angle}deg)`,
                  }}
                >
                  <span
                    className={cn(
                      "flex h-24 w-24 flex-col items-center justify-center rounded-full border text-center transition-all duration-500 md:h-28 md:w-28",
                      isActive
                        ? "scale-110 border-transparent text-cocoa shadow-luxe"
                        : "border-clay/30 bg-white/60 text-cocoa/70 hover:scale-105"
                    )}
                    style={isActive ? { backgroundColor: p.accent } : {}}
                  >
                    <span className="text-2xl">{p.flag}</span>
                    <span className="font-display text-sm font-semibold">
                      {p.cuisine}
                    </span>
                  </span>
                </button>
              );
            })}
            <div className="absolute left-1/2 top-1/2 flex h-32 w-32 -translate-x-1/2 -translate-y-1/2 flex-col items-center justify-center rounded-full glass text-center shadow-glass md:h-36 md:w-36">
              <span className="font-display text-3xl font-bold text-cocoa">
                M&amp;Y
              </span>
              <span className="text-xs uppercase tracking-widest text-clay">
                Fusion
              </span>
            </div>
          </Reveal>

          {/* Progress bars */}
          <div className="glass rounded-3xl p-8 shadow-glass md:p-10">
            <div className="mb-6 flex items-center gap-3">
              <span className="text-4xl">{profile.flag}</span>
              <div>
                <h3 className="font-display text-2xl font-bold text-cocoa">
                  {profile.cuisine} Cuisine
                </h3>
                <p className="text-sm text-clay">Signature flavor balance</p>
              </div>
            </div>

            <div className="space-y-5">
              {profile.attributes.map((attr, i) => (
                <div key={attr.label}>
                  <div className="mb-1.5 flex items-center justify-between text-sm font-medium text-cocoa">
                    <span>{attr.label}</span>
                    <span className="tabular-nums text-clay">{attr.value}%</span>
                  </div>
                  <div className="h-2.5 overflow-hidden rounded-full bg-cocoa/10">
                    <motion.div
                      key={`${profile.cuisine}-${attr.label}`}
                      initial={{ width: 0 }}
                      animate={{ width: `${attr.value}%` }}
                      transition={{
                        duration: 0.9,
                        delay: i * 0.1,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                      className="h-full rounded-full"
                      style={{ backgroundColor: profile.accent }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
