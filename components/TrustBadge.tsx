import { Star } from "lucide-react";

interface TrustBadgeProps {
  rating?: string;
  count?: string;
}

export default function TrustBadge({
  rating = "4,9",
  count = "1000+",
}: TrustBadgeProps) {
  return (
    <div className="inline-flex items-center gap-2 bg-white border border-border-blue rounded-full px-4 py-2 shadow-sm">
      <div className="flex items-center gap-0.5">
        {[...Array(5)].map((_, i) => (
          <Star
            key={i}
            size={13}
            className="fill-gold-star text-gold-star"
          />
        ))}
      </div>
      <span className="text-[0.8125rem] font-700 text-deep-blue">
        {rating} Google Bewertung
      </span>
      <span className="text-[0.8125rem] text-text-muted">·</span>
      <span className="text-[0.8125rem] font-600 text-text-muted">
        {count} Kunden
      </span>
    </div>
  );
}
