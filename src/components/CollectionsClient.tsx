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
  initialTier,
  initialStatus,
}: {
  sarees: Saree[];
  countryCode: string;
  countryName: string;
  currency: "INR" | "USD";
  settings: MultiplierSettings;
  initialOccasion: string;
  initialTier: string;
  initialStatus: string;
}) {
  const [search, setSearch] = useState("");
  const [occasion, setOccasion] = useState(initialOccasion || "All");
  const [tier, setTier] = useState(initialTier || "All");
  const [material, setMaterial] = useState("All");
  const [color, setColor] = useState("All");
  const [priceBand, setPriceBand] = useState("All");
  const [availability, setAvailability] = useState(initialStatus || "All");
  const [sortBy, setSortBy] = useState("newest");

  const uniqueMaterials = useMemo(
    () => Array.from(new Set(sarees.map((s) => s.silkType))),
    [sarees]
  );
  const uniqueColors = useMemo(
    () => Array.from(new Set(sarees.map((s) => s.color))),
    [sarees]
  );

  const filtered = useMemo(() => {
    const list = sarees.filter((s) => {
      if (!settings.showSoldArchive && s.status === "sold") return false;
      if (occasion !== "All" && s.occasion !== occasion) return false;
      if (tier !== "All" && s.tier !== tier) return false;
      if (material !== "All" && s.silkType !== material) return false;
      if (color !== "All" && s.color !== color) return false;
      if (availability === "available" && s.status !== "available") return false;
      if (availability === "sold" && s.status !== "sold") return false;

      if (priceBand === "under20" && s.baseInrPrice >= 20000) return false;
      if (
        priceBand === "20to35" &&
        (s.baseInrPrice < 20000 || s.baseInrPrice > 35000)
      )
        return false;
      if (priceBand === "40plus" && s.baseInrPrice < 40000) return false;

      if (search.trim()) {
        const q = search.toLowerCase();
        const hay =
          `${s.title} ${s.sku} ${s.silkType} ${s.embroideryCraft} ${s.color}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }

      return true;
    });

    if (sortBy === "price-asc") {
      return [...list].sort((a, b) => a.baseInrPrice - b.baseInrPrice);
    }
    if (sortBy === "price-desc") {
      return [...list].sort((a, b) => b.baseInrPrice - a.baseInrPrice);
    }
    return [...list].sort(
      (a, b) =>
        new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    );
  }, [
    sarees,
    settings.showSoldArchive,
    occasion,
    tier,
    material,
    color,
    priceBand,
    availability,
    search,
    sortBy,
  ]);

  function resetAll() {
    setSearch("");
    setOccasion("All");
    setTier("All");
    setMaterial("All");
    setColor("All");
    setPriceBand("All");
    setAvailability("All");
    setSortBy("newest");
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="border-b border-[#E5DDD0] pb-8">
        <span className="text-xs uppercase tracking-[0.2em] text-[#8C6D46]">
          PeacockHue Atelier Catalog
        </span>
        <h1 className="mt-2 font-serif text-4xl text-[#1C1917]">
          1-of-1 Hand-Embroidered Pure Silk Sarees
        </h1>
        <p className="mt-2 text-sm text-[#57534E] max-w-2xl">
          Showing prices in <strong>{currency}</strong> for{" "}
          <strong>{countryName}</strong>. Filter by occasion, silk material,
          colour, price, and availability.
        </p>

        {/* Multi-Attribute Filter Panel */}
        <div className="mt-6 bg-white border border-[#E5DDD0] rounded-2xl p-4 sm:p-5 space-y-4 text-xs">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="relative flex-1 min-w-[220px]">
              <Search className="w-4 h-4 text-[#8C6D46] absolute left-3 top-2.5" />
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search by saree name, SKU, embroidery, or weave..."
                className="w-full pl-9 pr-3 py-2 bg-[#FAF7F2] border border-[#D6C7B2] rounded-lg focus:outline-none focus:border-[#134E4A]"
              />
            </div>

            <div className="flex items-center gap-2">
              <SlidersHorizontal className="w-4 h-4 text-[#134E4A]" />
              <span className="text-[#57534E]">
                {filtered.length} {filtered.length === 1 ? "piece" : "pieces"}
              </span>
              <button
                onClick={resetAll}
                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border border-[#D6C7B2] hover:bg-[#F3ECE1]"
              >
                <RotateCcw className="w-3 h-3" />
                Reset
              </button>
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-7 gap-3">
            <select
              value={occasion}
              onChange={(e) => setOccasion(e.target.value)}
              className="bg-[#FAF7F2] border border-[#D6C7B2] rounded-lg px-2.5 py-2"
            >
              <option value="All">All Occasions</option>
              <option value="Casual Wear">Casual Wear</option>
              <option value="Party Wear">Party Wear</option>
            </select>

            <select
              value={tier}
              onChange={(e) => setTier(e.target.value)}
              className="bg-[#FAF7F2] border border-[#D6C7B2] rounded-lg px-2.5 py-2"
            >
              <option value="All">All Ranges</option>
              <option value="Standard">Standard (15k–25k)</option>
              <option value="Premium">Premium (40k+)</option>
            </select>

            <select
              value={material}
              onChange={(e) => setMaterial(e.target.value)}
              className="bg-[#FAF7F2] border border-[#D6C7B2] rounded-lg px-2.5 py-2"
            >
              <option value="All">All Silk Materials</option>
              {uniqueMaterials.map((m) => (
                <option key={m} value={m}>
                  {m}
                </option>
              ))}
            </select>

            <select
              value={color}
              onChange={(e) => setColor(e.target.value)}
              className="bg-[#FAF7F2] border border-[#D6C7B2] rounded-lg px-2.5 py-2"
            >
              <option value="All">All Colours</option>
              {uniqueColors.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>

            <select
              value={priceBand}
              onChange={(e) => setPriceBand(e.target.value)}
              className="bg-[#FAF7F2] border border-[#D6C7B2] rounded-lg px-2.5 py-2"
            >
              <option value="All">All Prices</option>
              <option value="under20">Under ₹20,000</option>
              <option value="20to35">₹20,000 – ₹35,000</option>
              <option value="40plus">₹40,000+ (Premium)</option>
            </select>

            <select
              value={availability}
              onChange={(e) => setAvailability(e.target.value)}
              className="bg-[#FAF7F2] border border-[#D6C7B2] rounded-lg px-2.5 py-2"
            >
              <option value="All">All Status</option>
              <option value="available">In Stock Only</option>
              <option value="sold">Sold Archive</option>
            </select>

            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="bg-[#FAF7F2] border border-[#D6C7B2] rounded-lg px-2.5 py-2 font-medium"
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
        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">
          {filtered.map((saree) => {
            const price = calculateDisplayPrice(
              saree.baseInrPrice,
              countryCode,
              settings
            );
            const isSold = saree.status === "sold";
            const isReserved = saree.status === "reserved";

            return (
              <Link
                key={saree.id}
                href={`/sarees/${saree.slug}`}
                className="group block bg-white border border-[#EAE2D6] rounded-xl overflow-hidden hover:shadow-lg transition duration-300"
              >
                <div className="relative aspect-[4/5] overflow-hidden bg-[#F3ECE1]">
                  <img
                    src={saree.images[0] || "/images/sarees/teal-resham.jpg"}
                    alt={saree.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                  />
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
          })}
        </div>
      )}
    </div>
  );
}
