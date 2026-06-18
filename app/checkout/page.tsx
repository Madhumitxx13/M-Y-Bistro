"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowLeft,
  Bike,
  Building2,
  CreditCard,
  Mail,
  Minus,
  Phone,
  Plus,
  ShoppingBag,
  Tag,
  User,
  Wallet,
} from "lucide-react";
import { useCart } from "@/lib/cart-context";
import { formatPrice, cn } from "@/lib/utils";
import { LiquidButton } from "@/components/ui/liquid-button";

type DiningOption = "Dine-in" | "Pickup" | "Delivery";
type PaymentMethod = "card" | "cash" | "table";

const TAX_RATE = 0.08875;
const SERVICE_RATE = 0.18;

const diningOptions: { value: DiningOption; icon: typeof Building2; hint: string }[] = [
  { value: "Dine-in", icon: Building2, hint: "Table service, 18% service charge applies" },
  { value: "Pickup", icon: ShoppingBag, hint: "Ready in ~20 minutes, no service charge" },
  { value: "Delivery", icon: Bike, hint: "Delivered to your address, no service charge" },
];

const paymentMethods: { value: PaymentMethod; icon: typeof CreditCard; label: string }[] = [
  { value: "card", icon: CreditCard, label: "Credit / Debit Card" },
  { value: "cash", icon: Wallet, label: "Cash" },
  { value: "table", icon: Building2, label: "Pay at Table" },
];

export default function CheckoutPage() {
  const router = useRouter();
  const {
    lines,
    subtotal,
    increment,
    decrement,
    promoCode,
    promoLabel,
    discount,
    promoError,
    applyPromo,
    removePromo,
    clear,
  } = useCart();

  const [dining, setDining] = useState<DiningOption>("Dine-in");
  const [payment, setPayment] = useState<PaymentMethod>("card");
  const [promoInput, setPromoInput] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);

  const discountedSubtotal = subtotal - discount;
  const serviceCharge = dining === "Dine-in" ? discountedSubtotal * SERVICE_RATE : 0;
  const tax = discountedSubtotal * TAX_RATE;
  const total = discountedSubtotal + serviceCharge + tax;

  const fieldBase =
    "w-full rounded-xl border border-charcoal/15 bg-white px-4 py-3 pl-11 text-charcoal placeholder:text-taupe focus:border-gold focus:outline-none focus:ring-2 focus:ring-gold/40";

  const validate = (form: HTMLFormElement) => {
    const data = new FormData(form);
    const next: Record<string, string> = {};
    if (!String(data.get("name") ?? "").trim()) next.name = "Full name is required.";
    const email = String(data.get("email") ?? "");
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) next.email = "Enter a valid email.";
    const phone = String(data.get("phone") ?? "");
    if (phone.trim().length < 7) next.phone = "Enter a valid phone number.";
    if (dining === "Delivery" && !String(data.get("address") ?? "").trim()) {
      next.address = "Delivery address is required.";
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!validate(e.currentTarget)) return;
    setSubmitting(true);
    const orderNumber = `MYB-${Math.floor(100000 + Math.random() * 900000)}`;
    const summary = {
      orderNumber,
      dining,
      payment,
      total,
      itemCount: lines.reduce((s, l) => s + l.qty, 0),
    };
    window.sessionStorage.setItem("myb-last-order", JSON.stringify(summary));
    setTimeout(() => {
      clear();
      router.push("/checkout/confirmation");
    }, 600);
  };

  const empty = lines.length === 0;

  return (
    <main className="min-h-screen bg-ivory pb-24 pt-28">
      <div className="container">
        <Link
          href="/#order"
          className="inline-flex items-center gap-2 text-sm font-medium text-charcoal/70 transition-colors hover:text-wine"
        >
          <ArrowLeft className="h-4 w-4" /> Back to menu
        </Link>

        <h1 className="mt-4 font-display text-4xl font-bold text-charcoal sm:text-5xl">
          Checkout
        </h1>

        {empty ? (
          <div className="mt-16 flex flex-col items-center justify-center rounded-3xl bg-white p-16 text-center shadow-glass">
            <ShoppingBag className="h-14 w-14 text-taupe/50" />
            <p className="mt-4 font-display text-xl text-charcoal">
              Your cart is empty
            </p>
            <p className="mt-1 text-charcoal/60">
              Add some signature dishes before checking out.
            </p>
            <LiquidButton asChild className="mt-6">
              <Link href="/#order">Browse Menu</Link>
            </LiquidButton>
          </div>
        ) : (
          <form
            onSubmit={onSubmit}
            noValidate
            className="mt-10 grid gap-8 lg:grid-cols-[1fr_400px]"
          >
            <div className="space-y-8">
              {/* Customer details */}
              <section className="rounded-3xl bg-white p-6 shadow-glass sm:p-8">
                <h2 className="font-display text-2xl font-bold text-charcoal">
                  Customer Details
                </h2>
                <div className="mt-5 space-y-4">
                  <div>
                    <div className="relative">
                      <User className="pointer-events-none absolute left-3.5 top-1/2 h-5 w-5 -translate-y-1/2 text-taupe" />
                      <input
                        name="name"
                        placeholder="Full name"
                        aria-invalid={!!errors.name}
                        aria-describedby={errors.name ? "err-name" : undefined}
                        className={fieldBase}
                      />
                    </div>
                    {errors.name && (
                      <p id="err-name" className="mt-1 text-sm text-wine">
                        {errors.name}
                      </p>
                    )}
                  </div>
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <div className="relative">
                        <Mail className="pointer-events-none absolute left-3.5 top-1/2 h-5 w-5 -translate-y-1/2 text-taupe" />
                        <input
                          name="email"
                          type="email"
                          placeholder="Email"
                          aria-invalid={!!errors.email}
                          aria-describedby={errors.email ? "err-email" : undefined}
                          className={fieldBase}
                        />
                      </div>
                      {errors.email && (
                        <p id="err-email" className="mt-1 text-sm text-wine">
                          {errors.email}
                        </p>
                      )}
                    </div>
                    <div>
                      <div className="relative">
                        <Phone className="pointer-events-none absolute left-3.5 top-1/2 h-5 w-5 -translate-y-1/2 text-taupe" />
                        <input
                          name="phone"
                          type="tel"
                          placeholder="Phone"
                          aria-invalid={!!errors.phone}
                          aria-describedby={errors.phone ? "err-phone" : undefined}
                          className={fieldBase}
                        />
                      </div>
                      {errors.phone && (
                        <p id="err-phone" className="mt-1 text-sm text-wine">
                          {errors.phone}
                        </p>
                      )}
                    </div>
                  </div>
                </div>
              </section>

              {/* Dining option */}
              <section className="rounded-3xl bg-white p-6 shadow-glass sm:p-8">
                <h2 className="font-display text-2xl font-bold text-charcoal">
                  Dining Option
                </h2>
                <div className="mt-5 grid gap-3 sm:grid-cols-3">
                  {diningOptions.map(({ value, icon: Icon, hint }) => (
                    <button
                      key={value}
                      type="button"
                      onClick={() => setDining(value)}
                      aria-pressed={dining === value}
                      className={cn(
                        "flex flex-col items-start gap-2 rounded-2xl border p-4 text-left transition-all",
                        dining === value
                          ? "border-gold bg-champagne/60 shadow-glass"
                          : "border-charcoal/15 bg-white hover:border-gold/50"
                      )}
                    >
                      <Icon className="h-5 w-5 text-wine" />
                      <span className="font-semibold text-charcoal">{value}</span>
                      <span className="text-xs text-charcoal/60">{hint}</span>
                    </button>
                  ))}
                </div>
                {dining === "Delivery" && (
                  <div className="mt-4">
                    <input
                      name="address"
                      placeholder="Delivery address"
                      aria-invalid={!!errors.address}
                      className="w-full rounded-xl border border-charcoal/15 bg-white px-4 py-3 text-charcoal placeholder:text-taupe focus:border-gold focus:outline-none focus:ring-2 focus:ring-gold/40"
                    />
                    {errors.address && (
                      <p className="mt-1 text-sm text-wine">{errors.address}</p>
                    )}
                  </div>
                )}
              </section>

              {/* Payment */}
              <section className="rounded-3xl bg-white p-6 shadow-glass sm:p-8">
                <h2 className="font-display text-2xl font-bold text-charcoal">
                  Payment Method
                </h2>
                <div className="mt-5 grid gap-3 sm:grid-cols-3">
                  {paymentMethods.map(({ value, icon: Icon, label }) => (
                    <button
                      key={value}
                      type="button"
                      onClick={() => setPayment(value)}
                      aria-pressed={payment === value}
                      className={cn(
                        "flex items-center gap-3 rounded-2xl border p-4 text-left transition-all",
                        payment === value
                          ? "border-gold bg-champagne/60 shadow-glass"
                          : "border-charcoal/15 bg-white hover:border-gold/50"
                      )}
                    >
                      <Icon className="h-5 w-5 text-wine" />
                      <span className="font-medium text-charcoal">{label}</span>
                    </button>
                  ))}
                </div>
              </section>

            </div>

            {/* Order summary */}
            <aside className="lg:sticky lg:top-28 lg:h-fit">
              <div className="rounded-3xl bg-white p-6 shadow-glass sm:p-8">
                <h2 className="font-display text-2xl font-bold text-charcoal">
                  Order Summary
                </h2>

                <ul className="no-scrollbar mt-5 max-h-64 space-y-3 overflow-y-auto">
                  {lines.map((l) => (
                    <li key={l.id} className="flex items-center gap-3">
                      <div className="relative h-14 w-14 flex-shrink-0 overflow-hidden rounded-xl">
                        <Image src={l.image} alt={l.name} fill sizes="56px" className="object-cover" />
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="truncate font-medium text-charcoal">{l.name}</p>
                        <p className="text-sm text-taupe">{formatPrice(l.price)}</p>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => decrement(l.id)}
                          aria-label={`Remove one ${l.name}`}
                          className="flex h-7 w-7 items-center justify-center rounded-full bg-champagne text-charcoal hover:bg-wine hover:text-cream"
                        >
                          <Minus className="h-3.5 w-3.5" />
                        </button>
                        <span className="w-4 text-center font-semibold tabular-nums">{l.qty}</span>
                        <button
                          type="button"
                          onClick={() => increment(l.id)}
                          aria-label={`Add one ${l.name}`}
                          className="flex h-7 w-7 items-center justify-center rounded-full bg-gold text-charcoal hover:bg-wine hover:text-cream"
                        >
                          <Plus className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </li>
                  ))}
                </ul>

                {/* Promo code */}
                <div className="mt-5 border-t border-charcoal/10 pt-4">
                  {promoCode ? (
                    <div className="flex items-center justify-between rounded-xl bg-champagne/70 px-3.5 py-2.5 text-sm">
                      <span className="flex items-center gap-2 font-medium text-charcoal">
                        <Tag className="h-4 w-4 text-wine" /> {promoLabel}
                      </span>
                      <button
                        type="button"
                        onClick={removePromo}
                        className="text-taupe underline hover:text-wine"
                      >
                        Remove
                      </button>
                    </div>
                  ) : (
                    <div>
                      <div className="flex gap-2">
                        <input
                          value={promoInput}
                          onChange={(e) => setPromoInput(e.target.value)}
                          placeholder="Promo code"
                          aria-label="Promo code"
                          className="min-w-0 flex-1 rounded-xl border border-charcoal/15 bg-white px-3.5 py-2.5 text-sm text-charcoal placeholder:text-taupe focus:border-gold focus:outline-none focus:ring-2 focus:ring-gold/40"
                        />
                        <button
                          type="button"
                          onClick={() => applyPromo(promoInput)}
                          className="rounded-xl bg-charcoal px-4 py-2.5 text-sm font-semibold text-cream hover:bg-wine"
                        >
                          Apply
                        </button>
                      </div>
                      {promoError && <p className="mt-1.5 text-sm text-wine">{promoError}</p>}
                    </div>
                  )}
                </div>

                <div className="mt-5 space-y-2 border-t border-charcoal/10 pt-4 text-sm">
                  <div className="flex items-center justify-between text-charcoal/70">
                    <span>Subtotal</span>
                    <span className="tabular-nums">{formatPrice(subtotal)}</span>
                  </div>
                  {discount > 0 && (
                    <div className="flex items-center justify-between text-wine">
                      <span>Discount</span>
                      <span className="tabular-nums">-{formatPrice(discount)}</span>
                    </div>
                  )}
                  {serviceCharge > 0 && (
                    <div className="flex items-center justify-between text-charcoal/70">
                      <span>Service charge (18%)</span>
                      <span className="tabular-nums">{formatPrice(serviceCharge)}</span>
                    </div>
                  )}
                  <div className="flex items-center justify-between text-charcoal/70">
                    <span>Tax</span>
                    <span className="tabular-nums">{formatPrice(tax)}</span>
                  </div>
                </div>

                <div className="mt-4 flex items-center justify-between border-t border-charcoal/15 pt-4">
                  <span className="font-display text-xl font-semibold text-charcoal">Total</span>
                  <span className="font-display text-3xl font-bold tabular-nums text-charcoal">
                    {formatPrice(total)}
                  </span>
                </div>

                <LiquidButton
                  type="submit"
                  size="lg"
                  disabled={submitting}
                  className="mt-6 w-full"
                >
                  {submitting ? "Placing Order…" : `Place Order — ${formatPrice(total)}`}
                </LiquidButton>
                <p className="mt-3 text-center text-xs text-taupe">
                  This is a demo checkout — no real payment is processed.
                </p>
              </div>
            </aside>
          </form>
        )}
      </div>
    </main>
  );
}
