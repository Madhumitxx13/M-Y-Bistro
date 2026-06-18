"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import {
  CalendarDays,
  Check,
  Clock,
  Mail,
  PartyPopper,
  Phone,
  User,
  Users,
} from "lucide-react";
import { LiquidButton } from "@/components/ui/liquid-button";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { cn } from "@/lib/utils";

const fieldBase =
  "w-full rounded-xl border border-white/50 bg-white/60 px-4 py-3 pl-11 text-cocoa placeholder:text-clay/70 backdrop-blur focus:border-gold focus:outline-none focus:ring-2 focus:ring-gold/40";

const occasions = [
  "No special occasion",
  "Birthday",
  "Anniversary",
  "Date Night",
  "Business Dinner",
  "Celebration",
];

const seatingOptions = [
  { value: "indoor", label: "Indoor" },
  { value: "outdoor", label: "Outdoor" },
  { value: "private", label: "Private Dining" },
] as const;

export function Reservation() {
  const [submitted, setSubmitted] = useState(false);
  const [seating, setSeating] = useState<(typeof seatingOptions)[number]["value"]>("indoor");
  const [errors, setErrors] = useState<Record<string, string>>({});

  return (
    <section id="reserve" className="section-pad relative overflow-hidden">
      <div className="container">
        <div className="relative overflow-hidden rounded-[2.5rem] shadow-luxe">
          {/* Banner image */}
          <Image
            src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&q=80&w=1600"
            alt="Warm candlelit dining room at M&Y Bistro"
            fill
            sizes="100vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-cocoa/85 via-cocoa/55 to-cocoa/30" />

          <div className="relative grid gap-10 p-8 md:grid-cols-2 md:p-14">
            {/* Copy */}
            <div className="flex flex-col justify-center text-cream">
              <SectionHeading
                eyebrow="Reservations"
                title="Reserve Your Table"
                align="left"
                className="[&_h2]:text-cream [&_.eyebrow]:text-gold"
              />
              <p className="mt-5 max-w-md text-cream/85">
                An evening at M&amp;Y Bistro is more than a meal — it&apos;s a
                journey across three cultures. Secure your seat at the table.
              </p>
              <div className="mt-8 flex flex-wrap gap-6 text-sm">
                <div>
                  <p className="font-display text-lg font-semibold text-gold">
                    Open Daily
                  </p>
                  <p className="text-cream/80">5:00 PM – 11:30 PM</p>
                </div>
                <div>
                  <p className="font-display text-lg font-semibold text-gold">
                    Location
                  </p>
                  <p className="text-cream/80">142 Mediterranean Ave</p>
                </div>
              </div>
            </div>

            {/* Form card */}
            <Reveal className="glass rounded-3xl p-7 shadow-glass md:p-8">
              <AnimatePresence mode="wait">
                {submitted ? (
                  <motion.div
                    key="done"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="flex flex-col items-center justify-center py-12 text-center"
                  >
                    <span className="flex h-16 w-16 items-center justify-center rounded-full bg-gold text-cocoa">
                      <Check className="h-8 w-8" />
                    </span>
                    <h3 className="mt-5 font-display text-2xl font-bold text-cocoa">
                      Table Reserved!
                    </h3>
                    <p className="mt-2 max-w-xs text-cocoa/70">
                      We&apos;ve sent a confirmation to your email. We can&apos;t
                      wait to host you.
                    </p>
                    <LiquidButton
                      variant="outline"
                      size="sm"
                      className="mt-6"
                      onClick={() => setSubmitted(false)}
                    >
                      Make Another
                    </LiquidButton>
                  </motion.div>
                ) : (
                  <motion.form
                    key="form"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onSubmit={(e) => {
                      e.preventDefault();
                      const data = new FormData(e.currentTarget);
                      const next: Record<string, string> = {};
                      if (!String(data.get("name") ?? "").trim()) next.name = "Name is required.";
                      const email = String(data.get("email") ?? "");
                      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) next.email = "Enter a valid email.";
                      if (String(data.get("phone") ?? "").trim().length < 7) next.phone = "Enter a valid phone.";
                      if (!data.get("guests")) next.guests = "Select guest count.";
                      if (!data.get("date")) next.date = "Pick a date.";
                      if (!data.get("time")) next.time = "Pick a time.";
                      setErrors(next);
                      if (Object.keys(next).length === 0) setSubmitted(true);
                    }}
                    noValidate
                    className="space-y-4"
                  >
                    <div>
                      <div className="relative">
                        <User className="pointer-events-none absolute left-3.5 top-1/2 h-5 w-5 -translate-y-1/2 text-clay" />
                        <input name="name" placeholder="Full name" aria-invalid={!!errors.name} className={fieldBase} />
                      </div>
                      {errors.name && <p className="mt-1 text-sm text-wine">{errors.name}</p>}
                    </div>
                    <div className="grid gap-4 sm:grid-cols-2">
                      <div>
                        <div className="relative">
                          <Mail className="pointer-events-none absolute left-3.5 top-1/2 h-5 w-5 -translate-y-1/2 text-clay" />
                          <input
                            name="email"
                            type="email"
                            placeholder="Email"
                            aria-invalid={!!errors.email}
                            className={fieldBase}
                          />
                        </div>
                        {errors.email && <p className="mt-1 text-sm text-wine">{errors.email}</p>}
                      </div>
                      <div>
                        <div className="relative">
                          <Phone className="pointer-events-none absolute left-3.5 top-1/2 h-5 w-5 -translate-y-1/2 text-clay" />
                          <input
                            name="phone"
                            type="tel"
                            placeholder="Phone"
                            aria-invalid={!!errors.phone}
                            className={fieldBase}
                          />
                        </div>
                        {errors.phone && <p className="mt-1 text-sm text-wine">{errors.phone}</p>}
                      </div>
                    </div>
                    <div className="grid gap-4 sm:grid-cols-2">
                      <div>
                        <div className="relative">
                          <Users className="pointer-events-none absolute left-3.5 top-1/2 h-5 w-5 -translate-y-1/2 text-clay" />
                          <select
                            name="guests"
                            required
                            defaultValue=""
                            aria-invalid={!!errors.guests}
                            className={`${fieldBase} appearance-none`}
                          >
                            <option value="" disabled>
                              Number of guests
                            </option>
                            {[1, 2, 3, 4, 5, 6, 7, 8].map((n) => (
                              <option key={n} value={n}>
                                {n} {n === 1 ? "guest" : "guests"}
                              </option>
                            ))}
                          </select>
                        </div>
                        {errors.guests && <p className="mt-1 text-sm text-wine">{errors.guests}</p>}
                      </div>
                      <div className="relative">
                        <PartyPopper className="pointer-events-none absolute left-3.5 top-1/2 h-5 w-5 -translate-y-1/2 text-clay" />
                        <select name="occasion" defaultValue={occasions[0]} className={`${fieldBase} appearance-none`}>
                          {occasions.map((o) => (
                            <option key={o} value={o}>
                              {o}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>
                    <div className="grid gap-4 sm:grid-cols-2">
                      <div>
                        <div className="relative">
                          <CalendarDays className="pointer-events-none absolute left-3.5 top-1/2 h-5 w-5 -translate-y-1/2 text-clay" />
                          <input name="date" type="date" aria-invalid={!!errors.date} className={fieldBase} />
                        </div>
                        {errors.date && <p className="mt-1 text-sm text-wine">{errors.date}</p>}
                      </div>
                      <div>
                        <div className="relative">
                          <Clock className="pointer-events-none absolute left-3.5 top-1/2 h-5 w-5 -translate-y-1/2 text-clay" />
                          <input name="time" type="time" aria-invalid={!!errors.time} className={fieldBase} />
                        </div>
                        {errors.time && <p className="mt-1 text-sm text-wine">{errors.time}</p>}
                      </div>
                    </div>

                    <div role="radiogroup" aria-label="Seating preference" className="grid grid-cols-3 gap-2">
                      {seatingOptions.map((opt) => (
                        <button
                          key={opt.value}
                          type="button"
                          role="radio"
                          aria-checked={seating === opt.value}
                          onClick={() => setSeating(opt.value)}
                          className={cn(
                            "rounded-xl border px-3 py-2.5 text-sm font-medium transition-all",
                            seating === opt.value
                              ? "border-gold bg-gold/20 text-cocoa"
                              : "border-white/50 bg-white/40 text-cocoa/70 hover:bg-white/60"
                          )}
                        >
                          {opt.label}
                        </button>
                      ))}
                    </div>

                    <LiquidButton type="submit" size="lg" className="w-full">
                      Reserve Table
                    </LiquidButton>
                  </motion.form>
                )}
              </AnimatePresence>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
