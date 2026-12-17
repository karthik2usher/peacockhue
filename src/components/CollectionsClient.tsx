"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { Search, SlidersHorizontal, RotateCcw } from "lucide-react";
import type { MultiplierSettings, Saree } from "@/lib/types";
import { calculateDisplayPrice } from "@/lib/pricing";

export function CollectionsClient({
  sarees,
  countryCode,
  countryName,
  currency,
  settings,
  initialOccasion,
  initialBrand,
  initialStatus,
}: {
  sarees: Saree[];
  countryCode: string;
  countryName: string;
  currency: "INR" | "USD";
  settings: MultiplierSettings;
  initialOccasion: string;
  initialBrand: string;
  initialStatus: string;
}) {
  const [search, setSearch] = useState("");
  const [brand, setBrand] = useState(initialBrand || "All");
  const [occasion, setOccasion] = useState(initialOccasion || "All");
  const [material, setMaterial] = useState("All");
  const [color, setColor] = useState("All");
  const [border, setBorder] = useState("All");
  const [blouseType, setBlouseType] = useState("All");
  const [priceBand, setPriceBand] = useState("All");
  const [availability, setAvailability] = useState(initialStatus || "All");
  const [sortBy, setSortBy] = useState("newest");
  const [compareIds, setCompareIds] = useState<string[]>([]);
  const [compareOpen, setCompareOpen] = useState(false);

  function toggleCompare(id: string) {
    setCompareIds((prev) =>
      prev.includes(id)
        ? prev.filter((x) => x !== id)
        : prev.length < 2
        ? [...prev, id]
        : [prev[1], id]
    );
  }

  const uniqueMaterials = useMemo(
    () => Array.from(new Set(sarees.map((s) => s.silkType))),
    [sarees]
  );
  const uniqueColors = useMemo(
    () => Array.from(new Set(sarees.map((s) => s.color))),
    [sarees]
  );
  const uniqueBorders = useMemo(
    () => Array.from(new Set(sarees.map((s) => s.border))),
    [sarees]
  );
  const uniqueBlouses = useMemo(
    () => Array.from(new Set(sarees.map((s) => s.blouseType))),
    [sarees]
  );

  const filtered = useMemo(() => {
    const list = sarees.filter((s) => {
      if (!settings.showSoldArchive && s.status === "sold") return false;
      if (brand !== "All" && s.brand !== brand) return false;
      if (occasion !== "All" && s.occasion !== occasion) return false;
      if (material !== "All" && s.silkType !== material) return false;
      if (color !== "All" && s.color !== color) return false;
      if (border !== "All" && s.border !== border) return false;
      if (blouseType !== "All" && s.blouseType !== blouseType) return false;
      if (availability === "available" && s.status !== "available") return false;
      if (availability === "sold" && s.status !== "sold") return false;

      const effective =
        s.saleInrPrice && s.saleInrPrice < s.baseInrPrice
          ? s.saleInrPrice
          : s.baseInrPrice;
      if (priceBand === "10to20" && (effective < 10000 || effective > 20000))
        return false;
      if (priceBand === "20to35" && (effective <= 20000 || effective > 35000))
        return false;
      if (priceBand === "40plus" && effective < 40000) return false;

      if (search.trim()) {
        const q = search.toLowerCase().trim();
        // Smart search synonyms & colour-family grouping
        const synonymMap: Record<string, string[]> = {
          green: ["emerald", "teal", "sage", "olive"],
          red: ["crimson", "ruby", "terracotta", "maroon"],
          blue: ["sapphire", "teal", "indigo", "midnight"],
          wedding: ["festive", "zardosi", "kasab", "pearl"],
          cocktail: ["festive", "noir", "badla", "exclusives"],
          office: ["casual", "matka", "crepe"],
          lightweight: ["440", "460", "490", "510", "520", "casual"],
        };
        const expanded = [q, ...(synonymMap[q] || [])];
        const hay =
          `${s.title} ${s.sku} ${s.silkType} ${s.embroideryCraft} ${s.color} ${s.pattern} ${s.border} ${s.occasion} ${s.brand} ${s.weightGrams}`.toLowerCase();
        if (!expanded.some((term) => hay.includes(term))) return false;
      }

      return true;
    });

    if (sortBy === "price-asc") {
      return [...list].sort(
        (a, b) =>
          (a.saleInrPrice || a.baseInrPrice) -
          (b.saleInrPrice || b.baseInrPrice)
      );
    }
    if (sortBy === "price-desc") {
      return [...list].sort(
        (a, b) =>
          (b.saleInrPrice || b.baseInrPrice) -
          (a.saleInrPrice || a.baseInrPrice)
      );
    }
    return [...list].sort(
      (a, b) =>
        new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    );
  }, [
    sarees,
    settings.showSoldArchive,
    brand,
    occasion,
    material,
    color,
    border,
    blouseType,
    priceBand,
    availability,
    search,
    sortBy,
  ]);

  function resetAll() {
    setSearch("");
    setBrand("All");
    setOccasion("All");
    setMaterial("All");
    setColor("All");
    setBorder("All");
    setBlouseType("All");
    setPriceBand("All");
    setAvailability("All");
    setSortBy("newest");
  }

  const isExclusivesView = brand === "Exclusives";

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div
        className={`rounded-2xl p-6 sm:p-8 border ${
          isExclusivesView
            ? "bg-gradient-to-br from-[#2B0F1A] via-[#1C1917] to-[#0F3D3E] text-[#FAF7F2] border-[#D4AF37]/60"
            : "bg-white border-[#E5DDD0]"
        }`}
      >
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <span
              className={`text-xs uppercase tracking-[0.2em] ${
                isExclusivesView ? "text-[#D4AF37]" : "text-[#8C6D46]"
              }`}
            >
              {isExclusivesView
                ? "Peacock Hue Exclusives • Royal Custom Embroidery"
                : brand === "Collectives"
                ? "Peacock Hue Collectives • Minimal & Modern"
                : "Peacock Hue • Cross-Category 1-of-1 Discovery"}
            </span>
            <h1
              className={`mt-2 font-serif text-3xl sm:text-4xl ${
                isExclusivesView ? "text-white" : "text-[#1C1917]"
              }`}
            >
              {isExclusivesView
                ? "Custom-Embroidered Signature Exclusives"
                : "1-of-1 Hand-Embroidered Pure Silk Sarees"}
            </h1>
            <p
              className={`mt-2 text-sm max-w-2xl ${
                isExclusivesView ? "text-[#E7E0D6]" : "text-[#57534E]"
              }`}
            >
              Showing prices in <strong>{currency}</strong> for{" "}
              <strong>{countryName}</strong>. Cross-category filters search
              across all non-repeating designs.
            </p>
          </div>

          {isExclusivesView && (
            <Link
              href="/contact?topic=Custom+Exclusives+Consultation"
              className="px-6 py-3 rounded-xl bg-[#D4AF37] text-[#1C1917] text-xs uppercase tracking-[0.16em] font-semibold hover:bg-[#E5C158] transition"
            >
              Customise Yours / Book a Call
            </Link>
          )}
        </div>

        {/* Quick-Pill Bar for Collectives Buyers */}
        {!isExclusivesView && (
          <div className="mt-5 flex flex-wrap gap-2 text-[11px]">
            <button
              type="button"
              onClick={() => {
                setPriceBand("10to20");
                setOccasion("All");
              }}
              className="px-3.5 py-1.5 rounded-full bg-[#F5EFE6] border border-[#D6C7B2] text-[#134E4A] font-medium hover:bg-[#134E4A] hover:text-white transition"
            >
              Under ₹20,000 (Entry Luxury)
            </button>
            <button
              type="button"
              onClick={() => {
                setOccasion("Festive");
                setPriceBand("All");
              }}
              className="px-3.5 py-1.5 rounded-full bg-[#F5EFE6] border border-[#D6C7B2] text-[#44403C] hover:bg-[#134E4A] hover:text-white transition"
            >
              Gifting &amp; Bridesmaids
            </button>
            <button
              type="button"
              onClick={() => {
                setOccasion("Casual Wear");
                setPriceBand("10to20");
              }}
              className="px-3.5 py-1.5 rounded-full bg-[#F5EFE6] border border-[#D6C7B2] text-[#44403C] hover:bg-[#134E4A] hover:text-white transition"
            >
              First-Time Saree Buyers
            </button>
          </div>
        )}

        {/* Cross-Category Multi-Attribute Filter Panel (MoM Section 5) */}
        <div className="mt-6 bg-[#FAF7F2] text-[#1C1917] border border-[#E5DDD0] rounded-xl p-4 space-y-3 text-xs">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="relative flex-1 min-w-[220px]">
              <Search className="w-4 h-4 text-[#8C6D46] absolute left-3 top-2.5" />
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search by saree name, SKU, pattern, border, or silk..."
                className="w-full pl-9 pr-3 py-2 bg-white border border-[#D6C7B2] rounded-lg focus:outline-none focus:border-[#134E4A]"
              />
            </div>

            <div className="flex items-center gap-2">
              <SlidersHorizontal className="w-4 h-4 text-[#134E4A]" />
              <span className="text-[#57534E]">
                {filtered.length} {filtered.length === 1 ? "piece" : "pieces"}
              </span>
              <button
                onClick={resetAll}
                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-white border border-[#D6C7B2] hover:bg-[#F3ECE1]"
              >
                <RotateCcw className="w-3 h-3" />
                Reset
              </button>
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2.5">
            <select
              value={brand}
              onChange={(e) => setBrand(e.target.value)}
              className="bg-white border border-[#D6C7B2] rounded-lg px-2.5 py-2 font-medium"
            >
              <option value="All">All Brands (Cross-Category)</option>
              <option value="Collectives">Peacock Hue Collectives</option>
              <option value="Exclusives">Peacock Hue Exclusives</option>
            </select>

            <select
              value={occasion}
              onChange={(e) => setOccasion(e.target.value)}
              className="bg-white border border-[#D6C7B2] rounded-lg px-2.5 py-2"
            >
              <option value="All">All Occasions</option>
              <option value="Casual Wear">Casual Wear</option>
              <option value="Festive">Festive</option>
            </select>

            <select
              value={priceBand}
              onChange={(e) => setPriceBand(e.target.value)}
              className="bg-white border border-[#D6C7B2] rounded-lg px-2.5 py-2"
            >
              <option value="All">All Prices</option>
              <option value="10to20">₹10,000 – ₹20,000</option>
              <option value="20to35">₹20,001 – ₹35,000</option>
              <option value="40plus">₹40,000+ (Exclusives)</option>
            </select>

            <select
              value={color}
              onChange={(e) => setColor(e.target.value)}
              className="bg-white border border-[#D6C7B2] rounded-lg px-2.5 py-2"
            >
              <option value="All">All Colours</option>
              {uniqueColors.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>

            <select
              value={material}
              onChange={(e) => setMaterial(e.target.value)}
              className="bg-white border border-[#D6C7B2] rounded-lg px-2.5 py-2"
            >
              <option value="All">All Materials</option>
              {uniqueMaterials.map((m) => (
                <option key={m} value={m}>
                  {m}
                </option>
              ))}
            </select>

            <select
              value={border}
              onChange={(e) => setBorder(e.target.value)}
              className="bg-white border border-[#D6C7B2] rounded-lg px-2.5 py-2"
            >
              <option value="All">All Borders</option>
              {uniqueBorders.map((b) => (
                <option key={b} value={b}>
                  {b}
                </option>
              ))}
            </select>

            <select
              value={blouseType}
              onChange={(e) => setBlouseType(e.target.value)}
              className="bg-white border border-[#D6C7B2] rounded-lg px-2.5 py-2"
            >
              <option value="All">All Blouse Types</option>
              {uniqueBlouses.map((bl) => (
                <option key={bl} value={bl}>
                  {bl}
                </option>
              ))}
            </select>

            <select
              value={availability}
              onChange={(e) => setAvailability(e.target.value)}
              className="bg-white border border-[#D6C7B2] rounded-lg px-2.5 py-2"
            >
              <option value="All">All Availability</option>
              <option value="available">In Stock Only</option>
              <option value="sold">Sold Archive</option>
            </select>

            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="bg-white border border-[#D6C7B2] rounded-lg px-2.5 py-2 font-medium lg:col-span-2"
            >
              <option value="newest">Sort: Newest</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
            </select>
          </div>
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="py-20 text-center text-sm text-[#78716C]">
          No sarees match your current filters.{" "}
          <button onClick={resetAll} className="text-[#134E4A] underline">
            Reset all filters
          </button>
        </div>
      ) : (
        <div className="mt-8 sm:mt-10 grid grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-7">
          {filtered.map((saree) => {
            const hasSale =
              Boolean(saree.saleInrPrice) &&
              Number(saree.saleInrPrice) < saree.baseInrPrice;
            const basePrice = calculateDisplayPrice(
              saree.baseInrPrice,
              countryCode,
              settings
            );
            const salePrice = hasSale
              ? calculateDisplayPrice(
                  Number(saree.saleInrPrice),
                  countryCode,
                  settings
                )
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
                key={saree.id}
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
                    src={
                      saree.images[1] ||
                      saree.images[0] ||
                      "/images/sarees/zardozi-macro.jpg"
                    }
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
                  <div className="mt-3 pt-2.5 border-t border-[#F3ECE1] flex items-start justify-between">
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
                    <div className="flex flex-col items-end gap-1">
                      <span className="text-[11px] text-[#134E4A] font-medium group-hover:underline">
                        {isSold ? "View Archive →" : "Explore Piece →"}
                      </span>
                      <button
                        type="button"
                        onClick={(e) => {
                          e.preventDefault();
                          toggleCompare(saree.id);
                        }}
                        className={`text-[10px] px-2 py-0.5 rounded border ${
                          compareIds.includes(saree.id)
                            ? "bg-[#134E4A] text-white border-[#134E4A]"
                            : "bg-[#FAF7F2] text-[#57534E] border-[#D6C7B2]"
                        }`}
                      >
                        {compareIds.includes(saree.id) ? "Comparing ✓" : "+ Compare"}
                      </button>
                    </div>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      )}

      {/* Floating Side-by-Side Compare Bar */}
      {compareIds.length > 0 && (
        <div className="fixed bottom-5 left-5 z-40 bg-[#1C1917] text-white border border-[#D4AF37]/60 rounded-xl px-4 py-3 shadow-2xl flex items-center gap-3 text-xs">
          <span>{compareIds.length}/2 selected to compare</span>
          {compareIds.length === 2 && (
            <button
              onClick={() => setCompareOpen(true)}
              className="px-3 py-1.5 rounded-lg bg-[#D4AF37] text-[#1C1917] font-semibold"
            >
              Compare Now
            </button>
          )}
          <button
            onClick={() => setCompareIds([])}
            className="text-[#A8A29E] hover:text-white"
          >
            Clear
          </button>
        </div>
      )}

      {/* Side-by-Side Saree Comparison Modal */}
      {compareOpen && compareIds.length === 2 && (
        <div className="fixed inset-0 z-50 bg-black/65 flex items-center justify-center p-4">
          <div className="bg-[#FAF7F2] border border-[#D6C7B2] rounded-2xl max-w-3xl w-full p-6 space-y-4 text-xs">
            <div className="flex justify-between items-center border-b border-[#E5DDD0] pb-3">
              <h3 className="font-serif text-2xl text-[#1C1917]">
                Side-by-Side Saree Comparison
              </h3>
              <button onClick={() => setCompareOpen(false)}>Close ✕</button>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {compareIds.map((id) => {
                const s = sarees.find((x) => x.id === id);
                if (!s) return null;
                const p = calculateDisplayPrice(
                  s.saleInrPrice || s.baseInrPrice,
                  countryCode,
                  settings
                );
                return (
                  <div
                    key={s.id}
                    className="bg-white border border-[#E5DDD0] rounded-xl p-4 space-y-2"
                  >
                    <img
                      src={s.images[0]}
                      alt={s.title}
                      className="w-full aspect-[4/5] object-cover object-top rounded-lg"
                    />
                    <p className="font-serif text-lg text-[#1C1917]">{s.title}</p>
                    <p className="font-semibold text-[#134E4A]">{p.formatted}</p>
                    <p><strong>Material:</strong> {s.silkType}</p>
                    <p><strong>Weight:</strong> {s.weightGrams}g</p>
                    <p><strong>Border:</strong> {s.border}</p>
                    <p><strong>Blouse:</strong> {s.blouseType}</p>
                    <Link
                      href={`/sarees/${s.slug}`}
                      className="inline-block mt-2 px-4 py-2 rounded-lg bg-[#134E4A] text-white font-medium"
                    >
                      View Saree →
                    </Link>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
