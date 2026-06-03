import { Star, StarHalf } from "lucide-react";

export function RatingStars({ value, size = 14 }: { value: number; size?: number }) {
  const full = Math.floor(value);
  const half = value - full >= 0.5;
  return (
    <div className="flex items-center gap-0.5 text-brand-amber">
      {Array.from({ length: 5 }).map((_, i) => {
        if (i < full) return <Star key={i} size={size} className="fill-current" strokeWidth={0} />;
        if (i === full && half) return <StarHalf key={i} size={size} className="fill-current" strokeWidth={0} />;
        return <Star key={i} size={size} className="text-muted-foreground/40" />;
      })}
    </div>
  );
}
