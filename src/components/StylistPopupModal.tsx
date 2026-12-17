"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Sparkles, X, RotateCcw, ArrowRight } from "lucide-react";
import type { MultiplierSettings, Saree } from "@/lib/types";
import { calculateDisplayPrice } from "@/lib/pricing";

export function openStylistPopup() {
  window.dispatchEvent(new CustomEvent("ph:open-stylist"));
}

export function StylistPopupTrigger({
  label = "Launch 30-Sec AI Stylist",
  className = "",
}: {
  label?: string;
  className?: string;
}) {
  return (
    <button
      type="button"
      onClick={openStylistPopup}
      className={
        className ||
        "inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#134E4A] text-white text-xs uppercase tracking-[0.16em] font-semibold hover:bg-[#0F3D3E] transition shadow-sm"
      }
    >
      <Sparkles className="w-4 h-4 text-[#D4AF37]" />
      {label}
    </button>
  );
}

export function StylistPopupModal({ countryCode }: { countryCode: string }) {
  const [open, setOpen] = useState(false);
  const [step, setStep] = useState<1 | 2 | 3 | 4>(1);
  const [occasion, setOccasion] = useState<"Casual Wear" | "Festive" | "Any">(
    "Casual Wear"
  );
  const [budget, setBudget] = useState<"under16" | "16to25" | "40plus">(
    "under16"
  );
  const [sarees, setSarees] = useState<Saree[]>([]);
  const [settings, setSettings] = useState<MultiplierSettings | null>(null);

  useEffect(() => {
    const handler = () => {
      setOpen(true);
      setStep(1);
      fetch("/api/sarees")
        .then((r) => r.json())
        .then((d) => {
          setSarees(d.sarees || []);
          setSettings(d.settings || null);
        })
        .catch(() => {});
    };
    window.addEventListener("ph:open-stylist", handler);
    return () => window.removeEventListener("ph:open-stylist", handler);
  }, []);

  if (!open) return null;

  const matches = sarees
    .filter((s) => s.status === "available")
    .filter((s) => {
      if (occasion !== "Any" && s.occasion !== occasion) return false;
      const eff = s.saleInrPrice || s.baseInrPrice;
      if (budget === "under16" && eff > 17000) return false;
      if (budget === "16to25" && (eff < 16000 || eff > 26000)) return false;
      if (budget === "40plus" && eff < 40000) return false;
      return true;
    })
    .slice(0, 3);

  const finalPicks =
    matches.length > 0
      ? matches
      : sarees.filter((s) => s.status === "available").slice(0, 3);

  return (
    <div className="fixed inset-0 z-50 bg-black/65 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-[#FAF7F2] border border-[#D4AF37]/60 rounded-2xl max-w-2xl w-full p-6 sm:p-8 shadow-2xl space-y-6">
        <div className="flex items-start justify-between border-b border-[#E5DDD0] pb-4">
          <div>
            <span className="inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.2em] text-[#134E4A] font-semibold">
              <Sparkles className="w-3.5 h-3.5 text-[#D4AF37]" />
              30-Second AI Saree Stylist
            </span>
            <h2 className="font-serif text-2xl sm:text-3xl text-[#1C1917] mt-1">
              Quickly Find Your Perfect Pure Silk
            </h2>
          </div>
          <button
            onClick={() => setOpen(false)}
            className="p-1.5 text-[#57534E] hover:text-[#1C1917]"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {step === 1 && (
          <div className="space-y-3 text-xs">
            <p className="uppercase tracking-wider text-[#8C6D46] font-semibold">
              Step 1 of 3 — What is the occasion?
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {[
                { label: "Casual / Daytime", val: "Casual Wear" as const },
                { label: "Festive / Wedding", val: "Festive" as const },
                { label: "Thoughtful Gift", val: "Any" as const },
              ].map((o) => (
                <button
                  key={o.label}
                  onClick={() => {
                    setOccasion(o.val);
                    setStep(2);
                  }}
                  className="p-4 rounded-xl bg-white border border-[#D6C7B2] hover:border-[#134E4A] text-left font-serif text-base text-[#1C1917]"
                >
                  {o.label}
                </button>
              ))}
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="space-y-3 text-xs">
            <p className="uppercase tracking-wider text-[#8C6D46] font-semibold">
              Step 2 of 3 — Preferred Silk Vibe?
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {[
                "Jewel & Royal Tones",
                "Pastel & Minimalist",
                "Earthy Handloom",
              ].map((v) => (
                <button
                  key={v}
                  onClick={() => setStep(3)}
                  className="p-4 rounded-xl bg-white border border-[#D6C7B2] hover:border-[#134E4A] text-left font-serif text-base text-[#1C1917]"
                >
                  {v}
                </button>
              ))}
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="space-y-3 text-xs">
            <p className="uppercase tracking-wider text-[#8C6D46] font-semibold">
              Step 3 of 3 — Select Budget Range
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {[
                { label: "Under ₹17,000 (Collectives)", val: "under16" as const },
                { label: "₹16,000 – ₹25,000", val: "16to25" as const },
                { label: "₹40,000+ (Exclusives)", val: "40plus" as const },
              ].map((b) => (
                <button
                  key={b.label}
                  onClick={() => {
                    setBudget(b.val);
                    setStep(4);
                  }}
                  className="p-4 rounded-xl bg-white border border-[#D6C7B2] hover:border-[#134E4A] text-left font-serif text-base text-[#1C1917]"
                >
                  {b.label}
                </button>
              ))}
            </div>
          </div>
        )}

        {step === 4 && (
          <div className="space-y-4 text-xs">
            <div className="flex items-center justify-between">
              <p className="font-semibold text-[#134E4A]">
                Your Curated Single-Edition Matches:
              </p>
              <button
                onClick={() => setStep(1)}
                className="inline-flex items-center gap-1 text-[#57534E] hover:text-[#134E4A]"
              >
                <RotateCcw className="w-3 h-3" />
                Retake
              </button>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {finalPicks.map((s) => {
                const eff = s.saleInrPrice || s.baseInrPrice;
                const price = settings
                  ? calculateDisplayPrice(eff, countryCode, settings)
                  : { formatted: `₹${eff.toLocaleString("en-IN")}` };
                return (
                  <Link
                    key={s.id}
                    href={`/sarees/${s.slug}`}
                    onClick={() => setOpen(false)}
                    className="bg-white border border-[#E5DDD0] rounded-xl p-3 hover:border-[#134E4A] transition space-y-2"
                  >
                    <img
                      src={s.images[0]}
                      alt={s.title}
                      className="w-full aspect-[4/5] object-cover object-top rounded-lg"
                    />
                    <p className="font-serif text-sm text-[#1C1917] line-clamp-1">
                      {s.title}
                    </p>
                    <div className="flex items-center justify-between">
                      <span className="font-semibold">{price.formatted}</span>
                      <ArrowRight className="w-3.5 h-3.5 text-[#134E4A]" />
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
