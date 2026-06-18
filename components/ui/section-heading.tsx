import { cn } from "@/lib/utils";
import { Reveal } from "@/components/ui/reveal";

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "center",
  className,
}: {
  eyebrow: string;
  title: string;
  description?: string;
  align?: "center" | "left";
  className?: string;
}) {
  return (
    <div
      className={cn(
        "max-w-3xl",
        align === "center" ? "mx-auto text-center" : "text-left",
        className
      )}
    >
      <Reveal>
        <span className="eyebrow">
          <span className="h-px w-8 bg-clay/60" />
          {eyebrow}
        </span>
      </Reveal>
      <Reveal delay={1}>
        <h2 className="mt-4 text-balance text-[2.5rem] font-bold leading-[1.06] text-charcoal sm:text-5xl md:text-6xl lg:text-[4rem]">
          {title}
        </h2>
      </Reveal>
      {description && (
        <Reveal delay={2}>
          <p className="mt-6 text-balance text-lg leading-relaxed text-charcoal/75 md:text-xl">
            {description}
          </p>
        </Reveal>
      )}
    </div>
  );
}
