import Link from "next/link";
import { readDb } from "@/lib/db";
import { getActiveCountry } from "@/lib/geo";
import { CollectionsClient } from "@/components/CollectionsClient";
import { Feather, Sparkles, Award } from "lucide-react";

export const dynamic = "force-dynamic";

export default async function CollectivesPage({
  searchParams,
}: {
  searchParams: Promise<{ occasion?: string; status?: string }>;
}) {
  const params = await searchParams;
  const db = await readDb();
  const activeCountry = await getActiveCountry();

  const collectivesSarees = db.sarees.filter((s) => s.brand === "Collectives");

  return (
    <div>
      {/* Nadah-Inspired Luxury Collectives Landing Hero */}
      <section className="bg-gradient-to-br from-[#FAF7F2] via-[#F3ECE1] to-[#E9DFCE] border-b border-[#DFD4C3]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 space-y-5">
            <span className="inline-block px-3.5 py-1 rounded-full border border-[#134E4A]/30 bg-white/80 text-[#134E4A] text-[11px] uppercase tracking-[0.22em] font-semibold">
              Peacock Hue Collectives • Contemporary Silk
            </span>
            <h1 className="font-serif text-4xl sm:text-5xl leading-[1.12] text-[#1C1917]">
              Minimal, Modern &amp; Effortless Pure Silk.
            </h1>
            <p className="text-sm sm:text-base text-[#44403C] leading-relaxed max-w-xl">
              Crafted for 25–35 modern buyers, bridesmaids, and meaningful
              gifting—pure Mulberry, Matka, Crepe, and Organza silks with
              delicate hand embroidery starting from ₹12,500.
            </p>
            <div className="pt-2 flex flex-wrap gap-3 text-xs">
              <a
                href="#collectives-catalog"
                className="px-6 py-3.5 rounded-xl bg-[#134E4A] text-white uppercase tracking-[0.16em] font-semibold hover:bg-[#0F3D3E] transition"
              >
                Explore 5 Collectives Sarees
              </a>
              <Link
                href="/#ai-stylist"
                className="px-6 py-3.5 rounded-xl border border-[#1C1917]/30 bg-white text-[#1C1917] uppercase tracking-[0.16em] font-medium hover:border-[#134E4A] transition"
              >
                30-Sec AI Stylist
              </Link>
            </div>
          </div>

          {/* Staggered 3-Photo Editorial Positioning */}
          <div className="lg:col-span-6 grid grid-cols-3 gap-3 sm:gap-4 items-center">
            <div className="rounded-2xl overflow-hidden border border-[#D6C7B2] aspect-[3/4] shadow-md translate-y-4">
              <img
                src="/images/sarees/teal-resham.jpg"
                alt="Midnight Peacock Resham Silk"
                className="w-full h-full object-cover object-top"
              />
            </div>
            <div className="rounded-2xl overflow-hidden border border-[#134E4A]/40 aspect-[3/4] shadow-xl -translate-y-3">
              <img
                src="/images/sarees/terracotta-aari.jpg"
                alt="Terracotta Lotus Aari Silk"
                className="w-full h-full object-cover object-top"
              />
            </div>
            <div className="rounded-2xl overflow-hidden border border-[#D6C7B2] aspect-[3/4] shadow-md translate-y-2">
              <img
                src="/images/sarees/rose-mukaish.jpg"
                alt="Blush Rose Chikankari Silk"
                className="w-full h-full object-cover object-top"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 3-Pillar Collectives Promise Strip */}
      <section className="bg-white border-b border-[#E5DDD0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 grid grid-cols-1 md:grid-cols-3 gap-6 text-xs">
          <div className="flex items-center gap-3">
            <Feather className="w-5 h-5 text-[#134E4A] shrink-0" />
            <span>
              <strong>Feather-Light (440g–520g):</strong> Drapes in ~4 minutes
              without heavy Kanjivaram stiffness.
            </span>
          </div>
          <div className="flex items-center gap-3">
            <Sparkles className="w-5 h-5 text-[#134E4A] shrink-0" />
            <span>
              <strong>6.3m × 44&quot; + 80 cm Blouse:</strong> Standardised
              tailoring-ready pure silk dimensions.
            </span>
          </div>
          <div className="flex items-center gap-3">
            <Award className="w-5 h-5 text-[#134E4A] shrink-0" />
            <span>
              <strong>Strictly 1-of-1:</strong> Every saree is singular and
              moves to Sold Archive once claimed.
            </span>
          </div>
        </div>
      </section>

      {/* Filterable Collectives Catalog */}
      <div id="collectives-catalog">
        <CollectionsClient
          sarees={collectivesSarees}
          countryCode={activeCountry.code}
          countryName={activeCountry.name}
          currency={activeCountry.currency}
          settings={db.settings}
          initialOccasion={params.occasion || "All"}
          initialBrand="Collectives"
          initialStatus={params.status || "All"}
        />
      </div>
    </div>
  );
}
