"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Palette,
  Sparkles,
  Scissors,
  CheckCircle2,
  ArrowRight,
} from "lucide-react";

const SILK_BASES = [
  "Pure Mulberry Silk",
  "Pure Katan Silk",
  "Pure Handloom Matka Silk",
  "Pure Tussar-Gicha Silk",
  "Pure Crepe Silk",
  "Pure Organza-Silk",
];

const COLOUR_SWATCHES = [
  { name: "Deep Peacock Teal", hex: "#134E4A" },
  { name: "Royal Emerald", hex: "#065F46" },
  { name: "Champagne Ivory", hex: "#EDE2CE" },
  { name: "Crimson Ruby", hex: "#7F1D1D" },
  { name: "Terracotta Rust", hex: "#9A3412" },
  { name: "Midnight Noir", hex: "#1C1917" },
  { name: "Dusty Blush Rose", hex: "#D19A9A" },
  { name: "Antique Mustard Gold", hex: "#B08D57" },
  { name: "Sapphire Midnight Blue", hex: "#1E3A5F" },
  { name: "Imperial Wine Maroon", hex: "#4C1D24" },
  { name: "Sage Pistachio Green", hex: "#84A98C" },
  { name: "Lavender Plum", hex: "#6D4C7D" },
  { name: "Coral Peach", hex: "#E07A5F" },
  { name: "Burnt Tangerine", hex: "#C2410C" },
  { name: "Champagne Silver", hex: "#D6D3D1" },
  { name: "Olive Moss", hex: "#4D5D3B" },
  { name: "Rani Magenta", hex: "#9D174D" },
  { name: "Slate Charcoal", hex: "#334155" },
];

const EMBROIDERY_DESIGNS = [
  "Zardosi, Dabka & Cutdana",
  "Antique Kasab & Freshwater Pearls",
  "Kashmiri Aari Floral",
  "Resham Vine & Threadwork",
  "Shadow Chikankari & Mukaish",
  "Hand-Beaten Gold Badla",
];

const BORDER_STYLES = [
  "Scalloped Hand-Embroidered Border",
  "Minimalist Zari & Resham Border",
  "All-Over Jaal & Rich Pallu",
  "Scattered Butti with Contrast Edge",
];

export function CustomisationStudioClient({
  fallPicoFormatted,
  tasselsFormatted,
}: {
  fallPicoFormatted: string;
  tasselsFormatted: string;
}) {
  const [silkBase, setSilkBase] = useState(SILK_BASES[0]);
  const [selectedColor, setSelectedColor] = useState(COLOUR_SWATCHES[0]);
  const [embroidery, setEmbroidery] = useState(EMBROIDERY_DESIGNS[0]);
  const [borderStyle, setBorderStyle] = useState(BORDER_STYLES[0]);
  const [addFallPico, setAddFallPico] = useState(true);
  const [addTassels, setAddTassels] = useState(true);
  const [blousePref, setBlousePref] = useState("Custom Embroidered Blouse (80 cm)");

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [occasionDate, setOccasionDate] = useState("");
  const [notes, setNotes] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitting(true);

    const summary = `Bespoke Saree Request | Silk: ${silkBase} | Colour: ${selectedColor.name} | Embroidery: ${embroidery} | Border: ${borderStyle} | Blouse: ${blousePref} | Falls & Pico: ${
      addFallPico ? "Yes" : "No"
    } | Tassels: ${addTassels ? "Yes" : "No"} | Date: ${occasionDate} | Notes: ${notes}`;

    await fetch("/api/crm", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        companyName: `Bespoke Customisation (${selectedColor.name})`,
        contactName: name,
        email,
        phone,
        country: "Custom Saree Inquiry",
        estimatedVolume: "1-of-1 Custom Commission",
        interest: `${silkBase} • ${embroidery}`,
        notes: summary,
      }),
    });

    setSubmitting(false);
    setSubmitted(true);
  }

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14 space-y-14">
      <div className="text-center max-w-3xl mx-auto">
        <span className="text-xs uppercase tracking-[0.22em] text-[#8C6D46]">
          Peacock Hue Bespoke Studio
        </span>
        <h1 className="mt-2 font-serif text-4xl sm:text-5xl text-[#1C1917]">
          Design Your Own 1-of-1 Silk Saree
        </h1>
        <p className="mt-4 text-sm text-[#57534E] leading-relaxed">
          Go beyond finishing add-ons—choose your{" "}
          <strong>pure silk weave, custom dye colour, embroidery craft,
          border, blouse, falls &amp; pico, and handcrafted tassels</strong>.
          Every bespoke saree is crafted once exclusively for you.
        </p>
      </div>

      {/* Interactive Configurator + Live Preview */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Live Visual Preview Card */}
        <div className="lg:col-span-5 bg-white border border-[#D6C7B2] rounded-2xl p-6 space-y-5 lg:sticky lg:top-28">
          <div
            className="aspect-[4/5] rounded-xl border border-[#D4AF37]/50 relative overflow-hidden flex flex-col justify-end p-6 transition-colors duration-500"
            style={{ backgroundColor: selectedColor.hex }}
          >
            <div className="absolute inset-0 opacity-20 bg-[radial-gradient(circle_at_center,_#F3E5AB_1px,_transparent_1px)] bg-[length:22px_22px]" />
            <div className="relative z-10 bg-[#1C1917]/85 backdrop-blur-sm text-[#FAF7F2] rounded-xl p-4 border border-[#D4AF37]/40 space-y-1.5 text-xs">
              <span className="text-[10px] uppercase tracking-[0.2em] text-[#D4AF37]">
                Live Bespoke Preview • 6.3m × 44&quot;
              </span>
              <p className="font-serif text-lg text-white">
                {selectedColor.name} {silkBase}
              </p>
              <p className="text-[#E7E0D6]">{embroidery}</p>
              <p className="text-[#A8A29E] text-[11px]">{borderStyle}</p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3 text-xs">
            <div className="p-3 rounded-xl bg-[#FAF7F2] border border-[#E5DDD0]">
              <span className="text-[#8C6D46] block">Falls &amp; Pico</span>
              <span className="font-semibold text-[#1C1917]">
                {addFallPico ? `Included (+${fallPicoFormatted})` : "Not Selected"}
              </span>
            </div>
            <div className="p-3 rounded-xl bg-[#FAF7F2] border border-[#E5DDD0]">
              <span className="text-[#8C6D46] block">Silk Tassels</span>
              <span className="font-semibold text-[#1C1917]">
                {addTassels ? `Included (+${tasselsFormatted})` : "Not Selected"}
              </span>
            </div>
          </div>
        </div>

        {/* Step-by-Step Customiser Form */}
        <div className="lg:col-span-7 bg-white border border-[#E5DDD0] rounded-2xl p-6 sm:p-8 space-y-6 text-xs">
          {submitted ? (
            <div className="py-12 text-center space-y-4">
              <CheckCircle2 className="w-12 h-12 text-[#134E4A] mx-auto" />
              <h2 className="font-serif text-2xl text-[#1C1917]">
                Bespoke Design Submitted to Our Atelier!
              </h2>
              <p className="text-[#57534E] max-w-md mx-auto">
                Your custom colour ({selectedColor.name}) and embroidery (
                {embroidery}) brief is now logged in our CRM. Our head designer
                will connect with you within 24 hours with silk swatches &amp;
                pricing.
              </p>
              <Link
                href="/exclusives"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#134E4A] text-white font-semibold"
              >
                Explore Ready Exclusives <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* 1. Colour Swatches + Full Colour Wheel Picker */}
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                  <label className="flex items-center gap-2 font-semibold uppercase tracking-wider text-[#134E4A]">
                    <Palette className="w-4 h-4" />
                    1. Choose Custom Saree Colour ({selectedColor.name})
                  </label>
                  <label className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg border border-[#D6C7B2] bg-[#FAF7F2] cursor-pointer text-[11px] font-medium hover:border-[#134E4A]">
                    <span>Pick Any Shade:</span>
                    <input
                      type="color"
                      value={selectedColor.hex}
                      onChange={(e) =>
                        setSelectedColor({
                          name: `Custom Shade (${e.target.value.toUpperCase()})`,
                          hex: e.target.value,
                        })
                      }
                      className="w-6 h-6 rounded cursor-pointer border-0 bg-transparent p-0"
                    />
                  </label>
                </div>
                <div className="grid grid-cols-6 sm:grid-cols-9 gap-2.5">
                  {COLOUR_SWATCHES.map((c) => (
                    <button
                      type="button"
                      key={c.name}
                      onClick={() => setSelectedColor(c)}
                      title={c.name}
                      className={`h-9 rounded-lg border-2 transition ${
                        selectedColor.name === c.name
                          ? "border-[#1C1917] scale-110 shadow-md"
                          : "border-transparent opacity-80 hover:opacity-100"
                      }`}
                      style={{ backgroundColor: c.hex }}
                    />
                  ))}
                </div>
              </div>

              {/* 2. Pure Silk & Embroidery */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-semibold uppercase tracking-wider text-[#134E4A] mb-1.5">
                    2. Pure Silk Base
                  </label>
                  <select
                    value={silkBase}
                    onChange={(e) => setSilkBase(e.target.value)}
                    className="w-full border border-[#D6C7B2] rounded-lg px-3 py-2.5 bg-[#FAF7F2]"
                  >
                    {SILK_BASES.map((s) => (
                      <option key={s}>{s}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block font-semibold uppercase tracking-wider text-[#134E4A] mb-1.5">
                    3. Hand-Embroidery Design
                  </label>
                  <select
                    value={embroidery}
                    onChange={(e) => setEmbroidery(e.target.value)}
                    className="w-full border border-[#D6C7B2] rounded-lg px-3 py-2.5 bg-[#FAF7F2]"
                  >
                    {EMBROIDERY_DESIGNS.map((em) => (
                      <option key={em}>{em}</option>
                    ))}
                  </select>
                </div>
              </div>

              {/* 4. Border & Blouse */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-semibold uppercase tracking-wider text-[#134E4A] mb-1.5">
                    4. Border &amp; Pallu Style
                  </label>
                  <select
                    value={borderStyle}
                    onChange={(e) => setBorderStyle(e.target.value)}
                    className="w-full border border-[#D6C7B2] rounded-lg px-3 py-2.5 bg-[#FAF7F2]"
                  >
                    {BORDER_STYLES.map((b) => (
                      <option key={b}>{b}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block font-semibold uppercase tracking-wider text-[#134E4A] mb-1.5">
                    5. Blouse Customisation
                  </label>
                  <select
                    value={blousePref}
                    onChange={(e) => setBlousePref(e.target.value)}
                    className="w-full border border-[#D6C7B2] rounded-lg px-3 py-2.5 bg-[#FAF7F2]"
                  >
                    <option>Custom Embroidered Blouse (80 cm)</option>
                    <option>Tailored to Measurements</option>
                    <option>Unstitched Silk Blouse Piece</option>
                  </select>
                </div>
              </div>

              {/* 6. Finishing Add-Ons */}
              <div className="bg-[#FAF7F2] border border-[#E5DDD0] rounded-xl p-4 space-y-2.5">
                <span className="flex items-center gap-2 font-semibold uppercase tracking-wider text-[#1C1917]">
                  <Scissors className="w-4 h-4 text-[#134E4A]" />
                  6. Finishing Add-Ons
                </span>
                <label className="flex items-center justify-between cursor-pointer">
                  <span className="flex items-center gap-2">
                    <input
                      type="checkbox"
                      checked={addFallPico}
                      onChange={(e) => setAddFallPico(e.target.checked)}
                      className="accent-[#134E4A] w-4 h-4"
                    />
                    Hand-Finished Falls &amp; Pico
                  </span>
                  <span className="font-semibold text-[#134E4A]">
                    +{fallPicoFormatted}
                  </span>
                </label>
                <label className="flex items-center justify-between cursor-pointer">
                  <span className="flex items-center gap-2">
                    <input
                      type="checkbox"
                      checked={addTassels}
                      onChange={(e) => setAddTassels(e.target.checked)}
                      className="accent-[#134E4A] w-4 h-4"
                    />
                    Handcrafted Silk Tassels (Kuchus)
                  </span>
                  <span className="font-semibold text-[#134E4A]">
                    +{tasselsFormatted}
                  </span>
                </label>
              </div>

              {/* 7. Patron Contact */}
              <div className="space-y-3 pt-2 border-t border-[#F3ECE1]">
                <span className="flex items-center gap-2 font-semibold uppercase tracking-wider text-[#134E4A]">
                  <Sparkles className="w-4 h-4" />
                  7. Your Details (Receive Swatch &amp; Quote)
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <input
                    required
                    placeholder="Full Name *"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="border border-[#D6C7B2] rounded-lg px-3 py-2.5 bg-[#FAF7F2]"
                  />
                  <input
                    required
                    type="email"
                    placeholder="Email Address *"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="border border-[#D6C7B2] rounded-lg px-3 py-2.5 bg-[#FAF7F2]"
                  />
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <input
                    required
                    placeholder="WhatsApp / Phone *"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="border border-[#D6C7B2] rounded-lg px-3 py-2.5 bg-[#FAF7F2]"
                  />
                  <input
                    placeholder="Target Occasion Date (optional)"
                    value={occasionDate}
                    onChange={(e) => setOccasionDate(e.target.value)}
                    className="border border-[#D6C7B2] rounded-lg px-3 py-2.5 bg-[#FAF7F2]"
                  />
                </div>
                <textarea
                  rows={2}
                  placeholder="Any specific motif ideas, colour shade references, or blouse notes..."
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  className="w-full border border-[#D6C7B2] rounded-lg px-3 py-2.5 bg-[#FAF7F2]"
                />
              </div>

              <button
                disabled={submitting}
                type="submit"
                className="w-full py-4 rounded-xl bg-[#134E4A] text-white uppercase tracking-[0.18em] font-semibold hover:bg-[#0F3D3E] transition"
              >
                {submitting
                  ? "Sending Bespoke Design to Atelier..."
                  : "Request Bespoke Saree Commission"}
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
