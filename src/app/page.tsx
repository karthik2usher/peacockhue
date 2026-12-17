import Link from "next/link";
import { readDb } from "@/lib/db";
import { getActiveCountry } from "@/lib/geo";
import { SareeCard } from "@/components/SareeCard";
import { ReviewsSection } from "@/components/ReviewsSection";
import { SareeStylistQuiz } from "@/components/SareeStylistQuiz";
import {
  HeroVisualCarousel,
  VisualColourAndLookbook,
} from "@/components/HomeVisualShowcase";
import { StylistPopupTrigger } from "@/components/StylistPopupModal";
import { Sparkles, ShieldCheck, Globe2, Award, Crown, Palette, PackageSearch } from "lucide-react";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const db = await readDb();
  const activeCountry = await getActiveCountry();

  const collectivesSarees = db.sarees.filter(
    (s) =>
      s.brand === "Collectives" &&
      (s.status !== "sold" || db.settings.showSoldArchive)
  );
  const featuredCollectives = collectivesSarees.slice(0, 4);

  return (
    <div>
      {/* Interactive Full-Bleed Hero Carousel */}
      <HeroVisualCarousel />

      {/* Country-Specific Occasion & 30-Sec Stylist Bar */}
      <section className="border-b border-[#D6C7B2] bg-[#FAF7F2]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5 text-xs text-[#1C1917]">
            <span className="px-2.5 py-0.5 rounded-full bg-[#134E4A] text-white text-[10px] uppercase tracking-wider font-semibold">
              {activeCountry.name}
            </span>
            <span className="font-medium">{activeCountry.occasionBanner}</span>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <StylistPopupTrigger label="30-Sec AI Stylist Popup" />
            <Link
              href="/customisation"
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl border border-[#D6C7B2] bg-white text-[#1C1917] text-xs font-medium hover:border-[#134E4A] transition"
            >
              <Palette className="w-3.5 h-3.5 text-[#8C6D46]" />
              Custom Colour &amp; Embroidery
            </Link>
            <Link
              href="/track"
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl border border-[#D6C7B2] bg-white text-[#1C1917] text-xs font-medium hover:border-[#134E4A] transition"
            >
              <PackageSearch className="w-3.5 h-3.5 text-[#134E4A]" />
              Track Order
            </Link>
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
            <span>Strictly One Design Per Saree &amp; Colour</span>
          </div>
          <div className="flex items-center gap-3">
            <Globe2 className="w-5 h-5 text-[#134E4A] shrink-0" />
            <span>Tracked Envia India &amp; Global Delivery</span>
          </div>
          <div className="flex items-center gap-3">
            <ShieldCheck className="w-5 h-5 text-[#134E4A] shrink-0" />
            <span>Razorpay Protected INR &amp; USD Checkout</span>
          </div>
        </div>
      </section>

      {/* Visual Shop By Colour & 4-Panel Editorial Lookbook */}
      <VisualColourAndLookbook />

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
      <div id="ai-stylist">
        <SareeStylistQuiz
          sarees={db.sarees}
          countryCode={activeCountry.code}
          settings={db.settings}
        />
      </div>

      {/* Gateway to Peacock Hue Exclusives */}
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
