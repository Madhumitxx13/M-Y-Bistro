"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { CalendarCheck, Check, Clock, Home, Receipt } from "lucide-react";
import { LiquidButton } from "@/components/ui/liquid-button";
import { formatPrice } from "@/lib/utils";

type OrderSummary = {
  orderNumber: string;
  dining: string;
  payment: string;
  total: number;
  itemCount: number;
};

export default function ConfirmationPage() {
  const [order, setOrder] = useState<OrderSummary | null>(null);

  useEffect(() => {
    const raw = window.sessionStorage.getItem("myb-last-order");
    if (raw) setOrder(JSON.parse(raw) as OrderSummary);
  }, []);

  return (
    <main className="flex min-h-screen items-center justify-center bg-ivory px-4 pb-16 pt-28">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        className="w-full max-w-lg rounded-3xl bg-white p-8 text-center shadow-luxe sm:p-12"
      >
        <span className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-gold text-charcoal">
          <Check className="h-10 w-10" />
        </span>
        <h1 className="mt-6 font-display text-3xl font-bold text-charcoal sm:text-4xl">
          Order Confirmed!
        </h1>
        <p className="mt-3 text-charcoal/70">
          Thank you — your table is set and the kitchen has begun. A confirmation
          has been sent to your email.
        </p>

        {order && (
          <div className="mt-8 space-y-3 rounded-2xl bg-champagne/50 p-6 text-left">
            <div className="flex items-center justify-between">
              <span className="flex items-center gap-2 text-charcoal/70">
                <Receipt className="h-4 w-4 text-wine" /> Order Number
              </span>
              <span className="font-display font-bold text-charcoal">
                {order.orderNumber}
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="flex items-center gap-2 text-charcoal/70">
                <CalendarCheck className="h-4 w-4 text-wine" /> Dining Option
              </span>
              <span className="font-medium text-charcoal">{order.dining}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="flex items-center gap-2 text-charcoal/70">
                <Clock className="h-4 w-4 text-wine" /> Items
              </span>
              <span className="font-medium text-charcoal">{order.itemCount}</span>
            </div>
            <div className="flex items-center justify-between border-t border-charcoal/10 pt-3">
              <span className="font-display text-lg font-semibold text-charcoal">
                Total Paid
              </span>
              <span className="font-display text-2xl font-bold text-charcoal">
                {formatPrice(order.total)}
              </span>
            </div>
          </div>
        )}

        <LiquidButton asChild size="lg" className="mt-8 w-full">
          <Link href="/">
            <Home className="h-4 w-4" /> Back to Home
          </Link>
        </LiquidButton>
      </motion.div>
    </main>
  );
}
