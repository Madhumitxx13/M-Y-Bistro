import { Navbar } from "@/components/sections/navbar";
import { Hero } from "@/components/sections/hero";
import { SignatureDishes } from "@/components/sections/signature-dishes";
import { Ingredients } from "@/components/sections/ingredients";
import { FlavorProfile } from "@/components/sections/flavor-profile";
import { HowWeMakeIt } from "@/components/sections/how-we-make-it";
import { Testimonials } from "@/components/sections/testimonials";
import { Ordering } from "@/components/sections/ordering";
import { Reservation } from "@/components/sections/reservation";
import { Footer } from "@/components/sections/footer";
import { CartDrawer } from "@/components/sections/cart-drawer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main id="menu" className="relative overflow-x-hidden">
        <Hero />
        <SignatureDishes />
        <Ingredients />
        <FlavorProfile />
        <HowWeMakeIt />
        <Testimonials />
        <Ordering />
        <Reservation />
      </main>
      <Footer />
      <CartDrawer />
    </>
  );
}
