import Link from "next/link";
import { readDb } from "@/lib/db";
import { getActiveCountry } from "@/lib/geo";
import { calculateDisplayPrice } from "@/lib/pricing";
import { Scissors, Sparkles, Clock, ArrowRight } from "lucide-react";

export const dynamic = "force-dynamic";

export default async function CustomisationPage() {
  const db = await readDb();
  const activeCountry = await getActiveCountry();

  const fallPicoPrice = calculateDisplayPrice(
    db.settings.fallPicoFeeInr ?? 750,
    activeCountry.code,
    db.settings
  );
  const tasselsPrice = calculateDisplayPrice(
    db.settings.tasselsFeeInr ?? 1200,
    activeCountry.code,
    db.settings
  );

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-14 space-y-14">
      <div className="text-center max-w-2xl mx-auto">
        <span className="text-xs uppercase tracking-[0.22em] text-[#8C6D46]">
          Bespoke Finishing • Ready to Drape
        </span>
        <h1 className="mt-2 font-serif text-4xl sm:text-5xl text-[#1C1917]">
          Saree Customisation in 30 Seconds
        </h1>
        <p className="mt-4 text-sm text-[#57534E] leading-relaxed">
          Select your finishing options directly on any saree page and complete
          your entire 1-of-1 order in <strong>2 to 5 minutes</strong>.
        </p>
      </div>

      {/* Customisation Options & Pricing */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white border border-[#E5DDD0] rounded-2xl p-6 space-y-3">
          <div className="flex items-center justify-between">
            <Scissors className="w-5 h-5 text-[#134E4A]" />
            <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-[#F5EFE6] text-[#134E4A]">
              +{fallPicoPrice.formatted}
            </span>
          </div>
          <h2 className="font-serif text-xl text-[#1C1917]">
            Hand-Finished Fall &amp; Pico
          </h2>
          <p className="text-xs text-[#57534E] leading-relaxed">
            Colour-matched cotton fall and neat hand-rolled pico edges so your
            pure silk saree is ready to drape right out of the box.
          </p>
        </div>

        <div className="bg-white border border-[#E5DDD0] rounded-2xl p-6 space-y-3">
          <div className="flex items-center justify-between">
            <Sparkles className="w-5 h-5 text-[#134E4A]" />
            <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-[#F5EFE6] text-[#134E4A]">
              +{tasselsPrice.formatted}
            </span>
          </div>
          <h2 className="font-serif text-xl text-[#1C1917]">
            Handcrafted Silk Tassels
          </h2>
          <p className="text-xs text-[#57534E] leading-relaxed">
            Artisan-knotted silk kuchus along the pallu edge—weighted just
            enough for a clean, fluid fall.
          </p>
        </div>

        <div className="bg-white border border-[#E5DDD0] rounded-2xl p-6 space-y-3">
          <div className="flex items-center justify-between">
            <Clock className="w-5 h-5 text-[#134E4A]" />
            <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-[#F5EFE6] text-[#8C6D46]">
              Optional
            </span>
          </div>
          <h2 className="font-serif text-xl text-[#1C1917]">
            Custom Blouse Stitching
          </h2>
          <p className="text-xs text-[#57534E] leading-relaxed">
            Choose Unstitched or Custom Stitching at checkout. Our atelier team
            coordinates measurements immediately after order confirmation.
          </p>
        </div>
      </div>

      {/* 2-5 Minute Express Order Flow */}
      <div className="bg-[#134E4A] text-[#FAF7F2] rounded-2xl p-8 sm:p-10 flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="space-y-2 max-w-xl">
          <span className="text-[11px] uppercase tracking-[0.2em] text-[#D4AF37]">
            2–5 Minute Express Ordering
          </span>
          <h3 className="font-serif text-2xl sm:text-3xl text-white">
            Pick Your Saree → Tick Fall/Pico or Tassels → Pay via Razorpay
          </h3>
          <p className="text-xs text-[#D6E4E2]">
            No long forms or account creation required. Guest checkout locks
            your 1-of-1 saree instantly and generates insured Envia shipping.
          </p>
        </div>
        <Link
          href="/collections"
          className="shrink-0 inline-flex items-center gap-2 px-7 py-3.5 rounded-xl bg-[#D4AF37] text-[#1C1917] text-xs uppercase tracking-[0.16em] font-semibold hover:bg-[#E5C158] transition"
        >
          Start Express Order
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    </div>
  );
}
