import Link from "next/link";
import { readDb } from "@/lib/db";
import { getActiveCountry } from "@/lib/geo";
import { SareeCard } from "@/components/SareeCard";
import { ReviewsSection } from "@/components/ReviewsSection";
import { Sparkles, ShieldCheck, Globe2, Award } from "lucide-react";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const db = await readDb();
  const activeCountry = await getActiveCountry();

  const visibleSarees = db.sarees.filter(
    (s) => s.status !== "sold" || db.settings.showSoldArchive
  );
  const featured = visibleSarees.slice(0, 4);

  return (
    <div>
      {/* Hero Section */}
      <section className="relative bg-[#134E4A] text-[#FAF7F2] overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-28 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7">
            <span className="inline-block px-3 py-1 rounded-full border border-[#D4AF37]/60 text-[#F3E5AB] text-[11px] uppercase tracking-[0.22em]">
              Pure Silk • Hand-Embroidered • Never Repeated
            </span>
            <h1 className="mt-6 font-serif text-4xl sm:text-5xl lg:text-6xl leading-[1.12] text-white">
              Wearable Pure Silk, Crafted as Singular 1-of-1 Art.
            </h1>
            <p className="mt-6 text-base sm:text-lg text-[#D6E4E2] max-w-2xl leading-relaxed">
              Designed for modern Casual and Party Wear—effortless, hand-embroidered
              pure silk sarees without the weight or formality of heavy Kanjivarams.
              Once a piece is claimed, it is never woven or embroidered again.
            </p>
            <div className="mt-9 flex flex-wrap gap-4">
              <Link
                href="/collections?occasion=Party+Wear"
                className="px-7 py-3.5 rounded-lg bg-[#D4AF37] text-[#1C1917] text-xs uppercase tracking-[0.18em] font-semibold hover:bg-[#E5C158] transition"
              >
                Explore Party Wear
              </Link>
              <Link
                href="/collections?occasion=Casual+Wear"
                className="px-7 py-3.5 rounded-lg border border-[#F5EFE6]/50 text-[#FAF7F2] text-xs uppercase tracking-[0.18em] hover:bg-white/10 transition"
              >
                Explore Casual Wear
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5 grid grid-cols-2 gap-4">
            <div className="rounded-xl overflow-hidden border border-[#D4AF37]/30 aspect-[4/5] shadow-2xl translate-y-4">
              <img
                src="/images/sarees/ivory-kasab.jpg"
                alt="Ivory Kasab Silk Saree"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="rounded-xl overflow-hidden border border-[#D4AF37]/30 aspect-[4/5] shadow-2xl -translate-y-2">
              <img
                src="/images/sarees/emerald-zardosi.jpg"
                alt="Emerald Zardosi Silk Saree"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Trust Strip */}
      <section className="border-b border-[#E5DDD0] bg-[#F5EFE6]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 grid grid-cols-2 md:grid-cols-4 gap-6 text-xs text-[#44403C]">
          <div className="flex items-center gap-3">
            <Sparkles className="w-5 h-5 text-[#134E4A] shrink-0" />
            <span>100% Pure Silk &amp; Hand Embroidery</span>
          </div>
          <div className="flex items-center gap-3">
            <Award className="w-5 h-5 text-[#134E4A] shrink-0" />
            <span>Strictly 1-of-1 Non-Repeating Designs</span>
          </div>
          <div className="flex items-center gap-3">
            <Globe2 className="w-5 h-5 text-[#134E4A] shrink-0" />
            <span>Insured India &amp; Global Express Delivery</span>
          </div>
          <div className="flex items-center gap-3">
            <ShieldCheck className="w-5 h-5 text-[#134E4A] shrink-0" />
            <span>Razorpay Protected INR &amp; USD Checkout</span>
          </div>
        </div>
      </section>

      {/* Occasion & Range Showcase */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center max-w-2xl mx-auto">
          <span className="text-xs uppercase tracking-[0.2em] text-[#8C6D46]">
            Curated By Occasion &amp; Craft
          </span>
          <h2 className="mt-2 font-serif text-3xl sm:text-4xl text-[#1C1917]">
            Two Worlds of Hand-Embroidered Silk
          </h2>
        </div>

        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-8">
          <Link
            href="/collections?occasion=Casual+Wear"
            className="group relative rounded-2xl overflow-hidden border border-[#E5DDD0] bg-white p-8 flex flex-col justify-between min-h-[260px] hover:border-[#134E4A] transition"
          >
            <div>
              <span className="text-[11px] uppercase tracking-[0.2em] text-[#134E4A] font-medium">
                Standard &amp; Everyday Luxury
              </span>
              <h3 className="mt-2 font-serif text-3xl text-[#1C1917]">
                Casual Wear Silk
              </h3>
              <p className="mt-3 text-sm text-[#57534E] leading-relaxed">
                Breathable mulberry, matka, and crepe silks with delicate aari,
                chikankari, and resham borders—effortless elegance for daytime
                and intimate gatherings.
              </p>
            </div>
            <span className="mt-6 text-xs uppercase tracking-[0.18em] text-[#134E4A] font-semibold group-hover:underline">
              Browse Casual Wear →
            </span>
          </Link>

          <Link
            href="/collections?occasion=Party+Wear"
            className="group relative rounded-2xl overflow-hidden border border-[#D4AF37]/40 bg-[#1C1917] text-[#FAF7F2] p-8 flex flex-col justify-between min-h-[260px] hover:border-[#D4AF37] transition"
          >
            <div>
              <span className="text-[11px] uppercase tracking-[0.2em] text-[#D4AF37] font-medium">
                Festive &amp; Premium 40k+
              </span>
              <h3 className="mt-2 font-serif text-3xl text-white">
                Party Wear Silk
              </h3>
              <p className="mt-3 text-sm text-[#D6D3D1] leading-relaxed">
                Heirloom-grade kasab, zardozi, pearl, and badla handwork on
                luminous pure silk—commanding evening presence without heavy
                Kanjivaram bulk.
              </p>
            </div>
            <span className="mt-6 text-xs uppercase tracking-[0.18em] text-[#D4AF37] font-semibold group-hover:underline">
              Browse Party Wear →
            </span>
          </Link>
        </div>
      </section>

      {/* Featured 1-of-1 Sarees */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-wrap items-end justify-between gap-4 mb-8">
          <div>
            <span className="text-xs uppercase tracking-[0.2em] text-[#8C6D46]">
              Limited 75-Piece Atelier Drop
            </span>
            <h2 className="mt-1 font-serif text-3xl text-[#1C1917]">
              Featured 1-of-1 Creations
            </h2>
          </div>
          <Link
            href="/collections"
            className="text-xs uppercase tracking-[0.16em] text-[#134E4A] font-semibold hover:underline"
          >
            View All Sarees →
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {featured.map((saree) => (
            <SareeCard
              key={saree.id}
              saree={saree}
              countryCode={activeCountry.code}
              settings={db.settings}
            />
          ))}
        </div>
      </section>

      {/* Patron Reviews */}
      <ReviewsSection />
    </div>
  );
}
