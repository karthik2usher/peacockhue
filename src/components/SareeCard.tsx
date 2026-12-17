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
  const hasSale =
    Boolean(saree.saleInrPrice) &&
    Number(saree.saleInrPrice) < saree.baseInrPrice;
  const basePrice = calculateDisplayPrice(
    saree.baseInrPrice,
    countryCode,
    settings
  );
  const salePrice = hasSale
    ? calculateDisplayPrice(Number(saree.saleInrPrice), countryCode, settings)
    : null;
  const discountPct = hasSale
    ? Math.round(
        ((saree.baseInrPrice - Number(saree.saleInrPrice)) /
          saree.baseInrPrice) *
          100
      )
    : 0;

  const isSold = saree.status === "sold";
  const isReserved = saree.status === "reserved";

  return (
    <Link
      href={`/sarees/${saree.slug}`}
      className={`group block bg-white border rounded-xl overflow-hidden hover:shadow-lg transition duration-300 ${
        saree.brand === "Exclusives"
          ? "border-[#D4AF37]/60"
          : "border-[#EAE2D6]"
      }`}
    >
      <div className="relative aspect-[4/5] overflow-hidden bg-[#F3ECE1]">
        <img
          src={saree.images[0] || "/images/sarees/teal-resham.jpg"}
          alt={saree.title}
          className="w-full h-full object-cover object-top transition duration-500 group-hover:opacity-0"
        />
        <img
          src={saree.images[1] || saree.images[0] || "/images/sarees/zardozi-macro.jpg"}
          alt={`${saree.title} embroidery detail`}
          className="absolute inset-0 w-full h-full object-cover object-center opacity-0 group-hover:opacity-100 group-hover:scale-105 transition duration-500"
        />

        <div className="absolute top-3 left-3 flex flex-wrap gap-1.5">
          <span
            className={`px-2.5 py-1 rounded-full text-[10px] uppercase tracking-wider font-medium ${
              saree.brand === "Exclusives"
                ? "bg-[#2B0F1A] text-[#F3E5AB] border border-[#D4AF37]/50"
                : "bg-white/95 text-[#1C1917]"
            }`}
          >
            {saree.brand}
          </span>
          <span className="px-2.5 py-1 rounded-full text-[10px] uppercase tracking-wider bg-[#134E4A]/90 text-white">
            Single Edition
          </span>
        </div>

        {/* Saree Details & Dimensions Overlay on Image */}
        {!isSold && !isReserved && (
          <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 via-black/55 to-transparent pt-8 pb-2.5 px-3 text-white">
            <p className="text-[11px] font-medium text-[#F3E5AB] truncate">
              {saree.embroideryCraft}
            </p>
            <p className="text-[10px] text-white/90 truncate mt-0.5">
              {saree.dimensions} • {saree.weightGrams}g • {saree.blouseLength} Blouse
            </p>
          </div>
        )}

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
          {saree.border} • {saree.blouseType}
        </p>
        <div className="mt-3 pt-2.5 border-t border-[#F3ECE1] flex items-start justify-between gap-2">
          <div>
            {salePrice ? (
              <>
                <div className="flex items-baseline gap-2">
                  <span className="text-base font-semibold text-[#1C1917]">
                    {salePrice.formatted}
                  </span>
                  <span className="text-xs line-through text-[#A8A29E]">
                    {basePrice.formatted}
                  </span>
                </div>
                <span className="text-[10px] font-semibold text-[#134E4A] block">
                  Save {discountPct}% • Limited Offer
                </span>
              </>
            ) : (
              <span className="text-base font-semibold text-[#1C1917]">
                {basePrice.formatted}
              </span>
            )}
          </div>
          <span className="text-[11px] text-[#134E4A] font-medium group-hover:underline pt-0.5">
            {isSold ? "Archive →" : "Explore →"}
          </span>
        </div>
      </div>
    </Link>
  );
}
