import Link from "next/link";
import { readDb } from "@/lib/db";
import { getActiveCountry } from "@/lib/geo";
import { SareeCard } from "@/components/SareeCard";
import { ReviewsSection } from "@/components/ReviewsSection";
import { SareeStylistQuiz } from "@/components/SareeStylistQuiz";
import { Sparkles, ShieldCheck, Globe2, Award, Crown } from "lucide-react";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const db = await readDb();
  const activeCountry = await getActiveCountry();

  // Index focuses on Peacock Hue Collectives (target: 25-35 yr buyers, gifting, bridesmaids)
  const collectivesSarees = db.sarees.filter(
    (s) =>
      s.brand === "Collectives" &&
      (s.status !== "sold" || db.settings.showSoldArchive)
  );
  const featuredCollectives = collectivesSarees.slice(0, 4);

  return (
    <div>
      {/* Collectives-Focused Editorial Hero */}
      <section className="relative bg-[#134E4A] text-[#FAF7F2] overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-28 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7">
            <span className="inline-block px-3 py-1 rounded-full border border-[#D4AF37]/60 text-[#F3E5AB] text-[11px] uppercase tracking-[0.22em]">
              Peacock Hue Collectives • Pure Silk • 1-of-1
            </span>
            <h1 className="mt-6 font-serif text-4xl sm:text-5xl lg:text-6xl leading-[1.12] text-white">
              Effortless Pure Silk Sarees, Hand-Embroidered for Modern Occasions.
            </h1>
            <p className="mt-6 text-base sm:text-lg text-[#D6E4E2] max-w-2xl leading-relaxed">
              Designed for easy discovery and confident online buying—feather-light
              pure silk drapes for Casual Wear &amp; Festive celebrations, without
              the weight of heavy Kanjivarams. Every piece is 1-of-1 and never
              repeated.
            </p>
            <div className="mt-9 flex flex-wrap gap-4">
              <Link
                href="/collectives"
                className="px-7 py-3.5 rounded-lg bg-[#D4AF37] text-[#1C1917] text-xs uppercase tracking-[0.18em] font-semibold hover:bg-[#E5C158] transition"
              >
                Shop Collectives
              </Link>
              <Link
                href="/exclusives"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-lg border border-[#F5EFE6]/50 text-[#FAF7F2] text-xs uppercase tracking-[0.18em] hover:bg-white/10 transition"
              >
                <Crown className="w-4 h-4 text-[#D4AF37]" />
                Visit Exclusives Atelier
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5 grid grid-cols-2 gap-4">
            <div className="rounded-xl overflow-hidden border border-[#D4AF37]/30 aspect-[4/5] shadow-2xl translate-y-4">
              <img
                src="/images/sarees/teal-resham.jpg"
                alt="Peacock Hue Collectives Teal Silk Saree"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="rounded-xl overflow-hidden border border-[#D4AF37]/30 aspect-[4/5] shadow-2xl -translate-y-2">
              <img
                src="/images/sarees/terracotta-aari.jpg"
                alt="Peacock Hue Collectives Terracotta Aari Silk"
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

      {/* Featured Collectives Sarees */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="flex flex-wrap items-end justify-between gap-4 mb-8">
          <div>
            <span className="text-xs uppercase tracking-[0.2em] text-[#8C6D46]">
              Peacock Hue Collectives
            </span>
            <h2 className="mt-1 font-serif text-3xl text-[#1C1917]">
              Casual Wear &amp; Festive 1-of-1 Sarees
            </h2>
          </div>
          <Link
            href="/collectives"
            className="text-xs uppercase tracking-[0.16em] text-[#134E4A] font-semibold hover:underline"
          >
            View All Collectives →
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {featuredCollectives.map((saree) => (
            <SareeCard
              key={saree.id}
              saree={saree}
              countryCode={activeCountry.code}
              settings={db.settings}
            />
          ))}
        </div>
      </section>

      {/* 30-Second AI Saree Stylist Quiz */}
      <SareeStylistQuiz
        sarees={db.sarees}
        countryCode={activeCountry.code}
        settings={db.settings}
      />

      {/* Subtle Gateway to Peacock Hue Exclusives */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-8">
        <div className="rounded-2xl overflow-hidden border border-[#D4AF37]/60 bg-gradient-to-br from-[#2B0F1A] via-[#1C1917] to-[#0F3D3E] text-[#FAF7F2] p-8 sm:p-10 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.2em] text-[#D4AF37] font-medium">
              <Crown className="w-3.5 h-3.5" />
              Looking for Heirloom Custom Couture?
            </span>
            <h3 className="mt-2 font-serif text-2xl sm:text-3xl text-white">
              Step Into Peacock Hue Exclusives
            </h3>
            <p className="mt-2 text-xs sm:text-sm text-[#E7E0D6] leading-relaxed">
              Explore our royal, small-batch signature collection featuring 140+
              hours of hand-worked Zardosi, Kasab &amp; Pearls—or commission a
              bespoke colour &amp; embroidery design tailored to your occasion.
            </p>
          </div>
          <Link
            href="/exclusives"
            className="shrink-0 px-7 py-3.5 rounded-xl bg-[#D4AF37] text-[#1C1917] text-xs uppercase tracking-[0.18em] font-semibold hover:bg-[#E5C158] transition"
          >
            Enter Exclusives →
          </Link>
        </div>
      </section>

      {/* Patron Reviews */}
      <ReviewsSection />
    </div>
  );
}
