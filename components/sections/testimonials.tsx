import { testimonials } from "@/lib/data";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/ui/reveal";
import { CircularTestimonials } from "@/components/ui/circular-testimonials";

export function Testimonials() {
  return (
    <section className="section-pad relative overflow-hidden">
      <div className="container">
        <SectionHeading
          eyebrow="Customer Reviews"
          title="Praised by Critics & Guests Alike"
          description="From Michelin critics to first-time visitors, the verdict is unanimous."
        />

        <Reveal className="mt-16">
          <CircularTestimonials testimonials={testimonials} />
        </Reveal>
      </div>
    </section>
  );
}
