import { Star } from "lucide-react";
import { cn } from "@/lib/utils";

export function Rating({
  value,
  reviewCount,
  size = "sm",
  className,
}: {
  value: number;
  reviewCount?: number;
  size?: "sm" | "md";
  className?: string;
}) {
  const starSize = size === "sm" ? "h-3.5 w-3.5" : "h-4 w-4";
  return (
    <div
      className={cn("flex items-center gap-1", className)}
      role="img"
      aria-label={`Rated ${value} out of 5${
        reviewCount ? ` from ${reviewCount} reviews` : ""
      }`}
    >
      <Star className={cn(starSize, "fill-gold text-gold")} />
      <span
        className={cn(
          "font-semibold tabular-nums text-charcoal",
          size === "sm" ? "text-sm" : "text-base"
        )}
      >
        {value.toFixed(1)}
      </span>
      {reviewCount !== undefined && (
        <span className="text-xs text-taupe">({reviewCount})</span>
      )}
    </div>
  );
}
