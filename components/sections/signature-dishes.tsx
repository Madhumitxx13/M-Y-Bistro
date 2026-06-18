"use client";

import { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { Award, Clock, Flame, Heart, Leaf, Plus, Sparkles, Wheat } from "lucide-react";
import { signatureDishes, type Dish, type DietaryTag } from "@/lib/data";
import { useCart } from "@/lib/cart-context";
import { formatPrice, cn } from "@/lib/utils";
import { SectionHeading } from "@/components/ui/section-heading";
import { LiquidButton } from "@/components/ui/liquid-button";
import { Rating } from "@/components/ui/rating";
import { Modal } from "@/components/ui/modal";
import { staggerContainer, staggerItem } from "@/components/ui/reveal";

const dietaryIcon: Record<DietaryTag, typeof Leaf> = {
  Vegetarian: Leaf,
  Vegan: Leaf,
  "Gluten-Free": Wheat,
  Spicy: Flame,
};

function DishCard({ dish, onQuickView }: { dish: Dish; onQuickView: (d: Dish) => void }) {
  const { add, toggleFavorite, isFavorite } = useCart();
  const favorite = isFavorite(dish.id);

  return (
    <motion.article
      variants={staggerItem}
      whileHover={{ y: -10 }}
      transition={{ type: "spring", stiffness: 260, damping: 22 }}
      className="group relative flex flex-col overflow-hidden rounded-3xl bg-white shadow-glass transition-shadow duration-500 hover:shadow-lift"
    >
      {/* Image (4:5) */}
      <button
        onClick={() => onQuickView(dish)}
        className="relative block aspect-[4/5] w-full overflow-hidden text-left"
        aria-label={`Quick view ${dish.name}`}
      >
        <Image
          src={dish.image}
          alt={dish.name}
          fill
          sizes="(max-width: 768px) 100vw, 380px"
          className="object-cover transition-transform duration-1000 ease-out group-hover:scale-110"
        />
        {/* Glass reflection sweep */}
        <div className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/40 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
        <div className="absolute inset-0 bg-gradient-to-t from-charcoal/55 via-transparent to-transparent" />

        <span className="absolute left-4 top-4 rounded-full bg-white/85 px-3 py-1.5 text-xs font-semibold uppercase tracking-wider text-wine backdrop-blur">
          {dish.origin}
        </span>
        <span className="absolute right-4 top-4 flex items-center gap-1 rounded-full bg-charcoal/70 px-3 py-1.5 text-xs font-medium text-cream backdrop-blur">
          <Flame className="h-3.5 w-3.5 text-gold" />
          {dish.calories} cal
        </span>

        {(dish.chefPick || dish.bestSeller) && (
          <span className="absolute left-4 top-14 flex items-center gap-1 rounded-full bg-gold px-3 py-1 text-xs font-bold uppercase text-charcoal shadow-glass">
            {dish.chefPick ? (
              <>
                <Sparkles className="h-3 w-3" /> Chef&apos;s Pick
              </>
            ) : (
              <>
                <Award className="h-3 w-3" /> Best Seller
              </>
            )}
          </span>
        )}

        <div className="absolute bottom-4 left-4 right-4">
          <h3 className="font-display text-3xl font-bold text-cream drop-shadow-lg">
            {dish.name}
          </h3>
        </div>
      </button>

      <button
        onClick={(e) => {
          e.stopPropagation();
          toggleFavorite(dish.id);
        }}
        aria-label={favorite ? `Remove ${dish.name} from favorites` : `Add ${dish.name} to favorites`}
        aria-pressed={favorite}
        className={cn(
          "absolute bottom-[5.5rem] right-4 z-10 flex h-9 w-9 items-center justify-center rounded-full backdrop-blur transition-colors",
          favorite ? "bg-wine text-cream" : "bg-white/80 text-charcoal hover:bg-white"
        )}
      >
        <Heart className={cn("h-4 w-4", favorite && "fill-current")} />
      </button>

      {/* Body */}
      <div className="flex flex-1 flex-col p-6">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5">
          <Rating value={dish.rating} reviewCount={dish.reviewCount} />
          <span className="flex items-center gap-1 text-sm text-taupe">
            <Clock className="h-3.5 w-3.5" /> {dish.prepTime} min
          </span>
          {dish.dietary.map((tag) => {
            const Icon = dietaryIcon[tag];
            return (
              <span
                key={tag}
                title={tag}
                className="flex h-6 w-6 items-center justify-center rounded-full bg-champagne text-wine"
              >
                <Icon className="h-3.5 w-3.5" />
              </span>
            );
          })}
        </div>

        <p className="mt-3 text-base leading-relaxed text-charcoal/75">
          {dish.description}
        </p>

        <div className="mt-4 flex flex-wrap gap-2">
          {dish.flavorNotes.map((note) => (
            <span
              key={note}
              className="rounded-full bg-champagne/70 px-3 py-1 text-sm font-medium text-charcoal"
            >
              {note}
            </span>
          ))}
        </div>

        <p className="mt-4 text-sm uppercase tracking-wider text-taupe">
          {dish.ingredients.join(" · ")}
        </p>

        <div className="mt-auto flex items-center justify-between pt-6">
          <span className="font-display text-3xl font-bold text-charcoal">
            {formatPrice(dish.price)}
          </span>
          <LiquidButton
            size="sm"
            onClick={() =>
              add({
                id: dish.id,
                name: dish.name,
                price: dish.price,
                image: dish.image,
              })
            }
          >
            <Plus className="h-4 w-4" />
            Add to Cart
          </LiquidButton>
        </div>
      </div>
    </motion.article>
  );
}

export function SignatureDishes() {
  const [quickView, setQuickView] = useState<Dish | null>(null);
  const { add, toggleFavorite, isFavorite } = useCart();

  return (
    <section id="dishes" className="section-pad relative">
      <div className="container">
        <SectionHeading
          eyebrow="Signature Dishes"
          title="A Tasting Menu Across Three Cultures"
          description="Each plate is a passport — composed by our chefs to honor the soul of French, Italian, and American cooking."
        />

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="mt-16 grid gap-7 sm:grid-cols-2 lg:grid-cols-3"
        >
          {signatureDishes.map((dish) => (
            <DishCard key={dish.id} dish={dish} onQuickView={setQuickView} />
          ))}
        </motion.div>
      </div>

      <Modal
        open={!!quickView}
        onClose={() => setQuickView(null)}
        title={quickView?.name ?? "Quick view"}
      >
        {quickView && (
          <div>
            <div className="relative h-56 w-full sm:h-64">
              <Image
                src={quickView.image}
                alt={quickView.name}
                fill
                sizes="(max-width: 640px) 100vw, 512px"
                className="object-cover"
              />
            </div>
            <div className="p-6">
              <div className="flex items-start justify-between gap-3">
                <h3 className="font-display text-2xl font-bold text-charcoal">
                  {quickView.name}
                </h3>
                <button
                  onClick={() => toggleFavorite(quickView.id)}
                  aria-label="Toggle favorite"
                  aria-pressed={isFavorite(quickView.id)}
                  className={cn(
                    "flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-full",
                    isFavorite(quickView.id) ? "bg-wine text-cream" : "bg-champagne text-charcoal"
                  )}
                >
                  <Heart className={cn("h-4 w-4", isFavorite(quickView.id) && "fill-current")} />
                </button>
              </div>
              <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1.5">
                <Rating value={quickView.rating} reviewCount={quickView.reviewCount} size="md" />
                <span className="flex items-center gap-1 text-sm text-taupe">
                  <Clock className="h-4 w-4" /> {quickView.prepTime} min
                </span>
              </div>
              <p className="mt-3 text-charcoal/75">{quickView.description}</p>
              <p className="mt-3 text-sm uppercase tracking-wider text-taupe">
                {quickView.ingredients.join(" · ")}
              </p>
              <div className="mt-5 flex items-center justify-between">
                <span className="font-display text-2xl font-bold text-charcoal">
                  {formatPrice(quickView.price)}
                </span>
                <LiquidButton
                  onClick={() => {
                    add({
                      id: quickView.id,
                      name: quickView.name,
                      price: quickView.price,
                      image: quickView.image,
                    });
                    setQuickView(null);
                  }}
                >
                  <Plus className="h-4 w-4" /> Add to Cart
                </LiquidButton>
              </div>
            </div>
          </div>
        )}
      </Modal>
    </section>
  );
}
