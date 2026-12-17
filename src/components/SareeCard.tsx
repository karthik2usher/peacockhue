import Link from "next/link";
import type { MultiplierSettings, Saree } from "@/lib/types";
import { calculateDisplayPrice } from "@/lib/pricing";

export function SareeCard({
  saree,
  countryCode,
  settings,
}: {
  saree: Saree;
  countryCode: string;
  settings: MultiplierSettings;
}) {
  const price = calculateDisplayPrice(saree.baseInrPrice, countryCode, settings);
  const isSold = saree.status === "sold";
  const isReserved = saree.status === "reserved";

  return (
    <Link
      href={`/sarees/${saree.slug}`}
      className="group block bg-white border border-[#EAE2D6] rounded-xl overflow-hidden hover:shadow-lg transition duration-300"
    >
      <div className="relative aspect-[4/5] overflow-hidden bg-[#F3ECE1]">
        <img
          src={saree.images[0] || "/images/sarees/teal-resham.jpg"}
          alt={saree.title}
          className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
        />

        {/* Tier & Exclusivity Badges */}
        <div className="absolute top-3 left-3 flex flex-wrap gap-1.5">
          <span
            className={`px-2.5 py-1 rounded-full text-[10px] uppercase tracking-wider font-medium ${
              saree.tier === "Premium"
                ? "bg-[#1C1917] text-[#F3E5AB]"
                : "bg-white/90 text-[#1C1917]"
            }`}
          >
            {saree.tier}
          </span>
          <span className="px-2.5 py-1 rounded-full text-[10px] uppercase tracking-wider bg-[#134E4A]/90 text-white">
            1-of-1
          </span>
        </div>

        {isSold && (
          <div className="absolute inset-0 bg-black/45 flex items-center justify-center">
            <span className="px-4 py-1.5 border border-[#F3E5AB] text-[#F3E5AB] text-xs uppercase tracking-[0.2em] bg-[#1C1917]/80">
              Sold • Archived
            </span>
          </div>
        )}

        {isReserved && (
          <div className="absolute bottom-3 left-3 right-3 bg-[#1C1917]/90 text-[#F3E5AB] text-[11px] text-center py-1.5 rounded-md">
            Reserved in Checkout (15m Hold)
          </div>
        )}
      </div>

      <div className="p-4">
        <div className="flex items-center justify-between text-[11px] uppercase tracking-wider text-[#8C6D46]">
          <span>{saree.occasion}</span>
          <span>{saree.sku}</span>
        </div>
        <h3 className="mt-1 font-serif text-lg text-[#1C1917] group-hover:text-[#134E4A] transition line-clamp-1">
          {saree.title}
        </h3>
        <p className="mt-1 text-xs text-[#57534E] line-clamp-1">
          {saree.silkType} • {saree.color}
        </p>
        <p className="mt-0.5 text-[11px] text-[#78716C] line-clamp-1">
          {saree.embroideryCraft}
        </p>
        <div className="mt-3 pt-2.5 border-t border-[#F3ECE1] flex items-center justify-between">
          <span className="text-base font-semibold text-[#1C1917]">
            {price.formatted}
          </span>
          <span className="text-[11px] text-[#134E4A] font-medium group-hover:underline">
            {isSold ? "View Archive →" : "Explore Piece →"}
          </span>
        </div>
      </div>
    </Link>
  );
}
