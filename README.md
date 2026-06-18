# M&Y Bistro 🍷

A world-class luxury restaurant website for a **French · Italian · American** fusion bistro.
Built with a warm Mediterranean, Michelin-star editorial aesthetic — glassmorphism, cinematic
food photography, and orchestrated scroll animations.

## Tech Stack

- **Next.js 15** (App Router) + **React 19**
- **TypeScript**
- **Tailwind CSS** (custom brand design system)
- **ShadCN-style** UI primitives (`new-york`, Radix Slot, CVA)
- **Framer Motion** — scroll reveals, parallax, 3D tilt, staggered animations
- **Lucide React** + **React Icons**
- `usehooks-ts`

## Sections

1. **Hero** — `ContainerScroll` 3D scroll-reveal with parallax & floating glass stats
2. **Navigation** — `ExpandableTabs`, sticky glassmorphism, live cart badge
3. **Signature Dishes** — luxury 4:5 cards, glass-reflection hover, Add to Cart
4. **Ingredients Showcase** — 1:1 cards with cursor-tracking 3D tilt & glare
5. **Flavor Profile** — interactive flavor wheel + animated progress bars
6. **How We Make It** — scroll-driven 6-step timeline
7. **Customer Reviews** — `CircularTestimonials` orbiting avatars, autoplay
8. **Online Ordering** — search, category filters, cart, quantity controls, order summary
9. **Reservation** — glassmorphic form over a candlelit banner
10. **Footer** — link columns, contact, socials, newsletter signup

Plus a slide-in **Cart Drawer** with full quantity management, and SEO metadata,
OpenGraph, Twitter cards, and `Restaurant` JSON-LD structured data.

## Design System

Luxury fine-dining palette — deep burgundy, wine red, charcoal, warm ivory, antique gold:

| Token | Hex | Usage |
| --- | --- | --- |
| `ivory` (`sand`) | `#F6EEE1` | Warm page background |
| `cream` | `#FCF8F1` | Secondary cards |
| `champagne` (`sage`) | `#ECDCC4` | Section backgrounds |
| `gold` | `#C2A15A` | Antique gold — primary CTA |
| `goldDeep` | `#A07C36` | Gradient / dividers |
| `wine` (`clay`→taupe alias) | `#7C2433` | Hover / interactive accents |
| `burgundy` (`teal`) | `#4E1623` | Deep accents / headings |
| `charcoal` (`cocoa`) | `#241F1E` | Text / dark sections |
| `taupe` | `#8C7B6B` | Muted secondary text / borders |

> Old token names (`sand`, `sage`, `teal`, `clay`, `cocoa`) are kept as aliases mapped to the luxury roles for backward compatibility.

Fonts: **Playfair Display** (display) + **Inter** (body). Base body size 17px (18px on tablet+).

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### ⚠️ Windows note

If your project path contains an `&` (e.g. `M&Y Bistro`), the `npm run` shell wrapper
(cmd.exe) splits the path at `&` and fails. Run the Next binary directly instead:

```bash
node node_modules/next/dist/bin/next dev      # dev
node node_modules/next/dist/bin/next build    # production build
```

Or rename the parent folder to remove the `&`.

## Project Structure

```
app/                 # layout, page, global styles, SEO + JSON-LD
components/
  ui/                # LiquidButton, ContainerScroll, ExpandableTabs,
                     # CircularTestimonials, Reveal, SectionHeading
  sections/          # navbar, hero, signature-dishes, ingredients,
                     # flavor-profile, how-we-make-it, testimonials,
                     # ordering, reservation, footer, cart-drawer
lib/                 # utils, data (content source), cart-context
```

Imagery uses curated Unsplash photography (configured in `next.config.mjs`).
# M-Y-Bistro
