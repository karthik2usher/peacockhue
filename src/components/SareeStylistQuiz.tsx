"use client";

import { useState } from "react";
import Link from "next/link";
import { Sparkles, RotateCcw, ArrowRight } from "lucide-react";
import type { MultiplierSettings, Saree } from "@/lib/types";
import { calculateDisplayPrice } from "@/lib/pricing";

export function SareeStylistQuiz({
  sarees,
  countryCode,
  settings,
}: {
  sarees: Saree[];
  countryCode: string;
  settings: MultiplierSettings;
}) {
  const [step, setStep] = useState<1 | 2 | 3 | 4>(1);
  const [occasion, setOccasion] = useState<"Casual Wear" | "Festive" | "Any">(
    "Casual Wear"
  );
  const [vibe, setVibe] = useState<"jewel" | "pastel" | "earthy">("jewel");
  const [budget, setBudget] = useState<"under16" | "16to25" | "40plus">(
    "under16"
  );

  const matches = sarees
    .filter((s) => s.status === "available")
    .filter((s) => {
      if (occasion !== "Any" && s.occasion !== occasion) return false;
      const eff =
        s.saleInrPrice && s.saleInrPrice < s.baseInrPrice
          ? s.saleInrPrice
          : s.baseInrPrice;
      if (budget === "under16" && eff > 16500) return false;
      if (budget === "16to25" && (eff < 16000 || eff > 26000)) return false;
      if (budget === "40plus" && eff < 40000) return false;
      return true;
    })
    .slice(0, 3);

  const fallbackMatches =
    matches.length > 0
      ? matches
      : sarees.filter((s) => s.status === "available").slice(0, 3);

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="bg-white border border-[#D6C7B2] rounded-2xl p-6 sm:p-10 shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#F3ECE1] pb-5">
          <div>
            <span className="inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.2em] text-[#134E4A] font-semibold">
              <Sparkles className="w-3.5 h-3.5" />
              AI Saree Stylist • For First-Time &amp; Gifting Buyers
            </span>
            <h2 className="mt-1 font-serif text-2xl sm:text-3xl text-[#1C1917]">
              Find Your Perfect 1-of-1 Saree in 30 Seconds
            </h2>
          </div>
          {step > 1 && (
            <button
              onClick={() => setStep(1)}
              className="inline-flex items-center gap-1.5 text-xs text-[#57534E] hover:text-[#134E4A]"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Start Over
            </button>
          )}
        </div>

        {/* Step 1: Occasion */}
        {step === 1 && (
          <div className="mt-6 space-y-4">
            <p className="text-xs uppercase tracking-wider text-[#8C6D46] font-semibold">
              Step 1 of 3 — What is the occasion?
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
              {[
                {
                  label: "Casual Wear / Daytime",
                  sub: "Office festive, brunches, gallery & effortless wear",
                  val: "Casual Wear" as const,
                },
                {
                  label: "Festive / Wedding Guest",
                  sub: "Haldi, sangeet, reception & bridesmaids",
                  val: "Festive" as const,
                },
                {
                  label: "Gifting Someone Special",
                  sub: "Curated timeless pure silk across occasions",
                  val: "Any" as const,
                },
              ].map((opt) => (
                <button
                  key={opt.label}
                  onClick={() => {
                    setOccasion(opt.val);
                    setStep(2);
                  }}
                  className="p-5 rounded-xl border border-[#E5DDD0] bg-[#FAF7F2] hover:border-[#134E4A] hover:bg-white text-left transition"
                >
                  <p className="font-serif text-lg text-[#1C1917]">
                    {opt.label}
                  </p>
                  <p className="mt-1 text-[#57534E]">{opt.sub}</p>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Step 2: Colour Vibe */}
        {step === 2 && (
          <div className="mt-6 space-y-4">
            <p className="text-xs uppercase tracking-wider text-[#8C6D46] font-semibold">
              Step 2 of 3 — Pick your colour &amp; mood
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
              {[
                {
                  label: "Jewel & Royal Tones",
                  sub: "Emerald, Crimson Ruby, Sapphire, Peacock Teal",
                  val: "jewel" as const,
                },
                {
                  label: "Pastel & Luminous",
                  sub: "Champagne Ivory, Dusty Blush Rose",
                  val: "pastel" as const,
                },
                {
                  label: "Earthy & Warm Handloom",
                  sub: "Terracotta Rust, Antique Mustard Gold, Noir",
                  val: "earthy" as const,
                },
              ].map((opt) => (
                <button
                  key={opt.label}
                  onClick={() => {
                    setVibe(opt.val);
                    setStep(3);
                  }}
                  className="p-5 rounded-xl border border-[#E5DDD0] bg-[#FAF7F2] hover:border-[#134E4A] hover:bg-white text-left transition"
                >
                  <p className="font-serif text-lg text-[#1C1917]">
                    {opt.label}
                  </p>
                  <p className="mt-1 text-[#57534E]">{opt.sub}</p>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Step 3: Budget */}
        {step === 3 && (
          <div className="mt-6 space-y-4">
            <p className="text-xs uppercase tracking-wider text-[#8C6D46] font-semibold">
              Step 3 of 3 — Select your comfort range
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
              {[
                {
                  label: "Collectives Entry (Under ₹16,500)",
                  sub: "Ideal for first-time saree buyers & gifting",
                  val: "under16" as const,
                },
                {
                  label: "Collectives Signature (₹16k–₹25k)",
                  sub: "Hand-embroidered pure silk for celebrations",
                  val: "16to25" as const,
                },
                {
                  label: "Exclusives Couture (₹40,000+)",
                  sub: "140+ hrs Zardosi, Kasab & Freshwater Pearls",
                  val: "40plus" as const,
                },
              ].map((opt) => (
                <button
                  key={opt.label}
                  onClick={() => {
                    setBudget(opt.val);
                    setStep(4);
                  }}
                  className="p-5 rounded-xl border border-[#E5DDD0] bg-[#FAF7F2] hover:border-[#134E4A] hover:bg-white text-left transition"
                >
                  <p className="font-serif text-lg text-[#1C1917]">
                    {opt.label}
                  </p>
                  <p className="mt-1 text-[#57534E]">{opt.sub}</p>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Step 4: AI Curated Matches */}
        {step === 4 && (
          <div className="mt-6 space-y-4">
            <p className="text-xs text-[#134E4A] font-semibold">
              Stylist Picks ({vibe} palette • {occasion}) — Ready to ship via
              Envia:
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
              {fallbackMatches.map((s) => {
                const eff =
                  s.saleInrPrice && s.saleInrPrice < s.baseInrPrice
                    ? s.saleInrPrice
                    : s.baseInrPrice;
                const price = calculateDisplayPrice(eff, countryCode, settings);
                return (
                  <Link
                    key={s.id}
                    href={`/sarees/${s.slug}`}
                    className="group bg-[#FAF7F2] border border-[#E5DDD0] rounded-xl p-3.5 flex gap-3.5 hover:border-[#134E4A] transition text-xs"
                  >
                    <img
                      src={s.images[0]}
                      alt={s.title}
                      className="w-20 h-24 object-cover rounded-lg shrink-0"
                    />
                    <div className="flex flex-col justify-between">
                      <div>
                        <span className="text-[10px] uppercase tracking-wider text-[#8C6D46]">
                          {s.brand} • {s.weightGrams}g
                        </span>
                        <h3 className="font-serif text-sm text-[#1C1917] group-hover:text-[#134E4A]">
                          {s.title}
                        </h3>
                      </div>
                      <div className="flex items-center justify-between pt-2">
                        <span className="font-semibold text-[#1C1917]">
                          {price.formatted}
                        </span>
                        <span className="inline-flex items-center gap-1 text-[#134E4A] font-medium">
                          View <ArrowRight className="w-3 h-3" />
                        </span>
                      </div>
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
