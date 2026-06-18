"use client";

import { useState } from "react";
import { MapPin, Phone, Mail, Send, Check } from "lucide-react";
import {
  FaInstagram,
  FaFacebookF,
  FaXTwitter,
  FaYelp,
} from "react-icons/fa6";
import { LiquidButton } from "@/components/ui/liquid-button";

const columns = [
  {
    title: "Menu",
    links: ["Starters", "Pasta & Pizza", "Steaks", "Seafood", "Desserts"],
  },
  {
    title: "About",
    links: ["Our Story", "The Chefs", "Ingredients", "Careers", "Press"],
  },
  {
    title: "Visit",
    links: ["Reservations", "Private Events", "Gift Cards", "Hours", "Contact"],
  },
];

const socials = [
  { Icon: FaInstagram, label: "Instagram" },
  { Icon: FaFacebookF, label: "Facebook" },
  { Icon: FaXTwitter, label: "X" },
  { Icon: FaYelp, label: "Yelp" },
];

export function Footer() {
  const [subscribed, setSubscribed] = useState(false);

  return (
    <footer className="relative overflow-hidden bg-cocoa text-cream">
      <div className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full bg-gold/10 blur-3xl" />
      <div className="container relative py-16 md:py-20">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
          {/* Brand + newsletter */}
          <div>
            <div className="flex items-center gap-3">
              <span className="flex h-12 w-12 items-center justify-center rounded-full bg-gold font-display text-base font-bold text-cocoa">
                M&Y
              </span>
              <span className="font-display text-2xl font-bold">Bistro</span>
            </div>
            <p className="mt-5 max-w-sm text-cream/70">
              Where French elegance meets Italian passion and American comfort.
              A fusion dining experience crafted with love.
            </p>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                setSubscribed(true);
              }}
              className="mt-6"
            >
              <p className="mb-2 text-sm font-semibold uppercase tracking-wider text-gold">
                Join our newsletter
              </p>
              <div className="flex gap-2">
                <input
                  required
                  type="email"
                  placeholder="Your email"
                  className="min-w-0 flex-1 rounded-full border border-cream/20 bg-cream/10 px-4 py-3 text-cream placeholder:text-cream/50 focus:border-gold focus:outline-none focus:ring-2 focus:ring-gold/40"
                />
                <LiquidButton type="submit" size="icon" aria-label="Subscribe">
                  {subscribed ? (
                    <Check className="h-5 w-5" />
                  ) : (
                    <Send className="h-5 w-5" />
                  )}
                </LiquidButton>
              </div>
              {subscribed && (
                <p className="mt-2 text-sm text-sage">
                  Thank you — you&apos;re on the list! 🥂
                </p>
              )}
            </form>
          </div>

          {/* Link columns */}
          {columns.map((col) => (
            <div key={col.title}>
              <h4 className="font-display text-lg font-semibold text-gold">
                {col.title}
              </h4>
              <ul className="mt-4 space-y-2.5">
                {col.links.map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="text-cream/70 transition-colors hover:text-gold"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Contact row */}
        <div className="mt-14 grid gap-6 border-t border-cream/15 pt-10 sm:grid-cols-3">
          <div className="flex items-center gap-3">
            <MapPin className="h-5 w-5 text-gold" />
            <span className="text-cream/80">142 Mediterranean Ave, New York</span>
          </div>
          <div className="flex items-center gap-3">
            <Phone className="h-5 w-5 text-gold" />
            <span className="text-cream/80">+1 (212) 555-0142</span>
          </div>
          <div className="flex items-center gap-3">
            <Mail className="h-5 w-5 text-gold" />
            <span className="text-cream/80">hello@mybistro.com</span>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-10 flex flex-col items-center justify-between gap-5 border-t border-cream/15 pt-8 sm:flex-row">
          <p className="text-sm text-cream/60">
            © {new Date().getFullYear()} M&Y Bistro. All rights reserved.
          </p>
          <div className="flex gap-3">
            {socials.map(({ Icon, label }) => (
              <a
                key={label}
                href="#"
                aria-label={label}
                className="flex h-10 w-10 items-center justify-center rounded-full border border-cream/20 text-cream/80 transition-all hover:border-gold hover:bg-gold hover:text-cocoa"
              >
                <Icon className="h-4 w-4" />
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
