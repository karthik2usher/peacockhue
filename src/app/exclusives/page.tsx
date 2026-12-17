import Link from "next/link";
import { readDb } from "@/lib/db";
import { getActiveCountry } from "@/lib/geo";
import { SareeCard } from "@/components/SareeCard";
import {
  Crown,
  Feather,
  PhoneCall,
  Palette,
  PackageCheck,
  Globe2,
  Sparkles,
} from "lucide-react";

export const dynamic = "force-dynamic";

export default async function ExclusivesPage() {
  const db = await readDb();
  const activeCountry = await getActiveCountry();

  const exclusivesSarees = db.sarees.filter(
    (s) =>
      s.brand === "Exclusives" &&
      (s.status !== "sold" || db.settings.showSoldArchive)
  );

  const craftStories = [
    {
      craft: "Zardosi, Dabka & Cutdana",
      region: "Lucknow & Agra Karigars",
      hours: "160+ Artisan Hours",
      desc: "Fine metallic coiled wire, sequins, and hand-strung pearls worked onto pure Katan Mulberry silk.",
    },
    {
      craft: "Antique Kasab & Freshwater Pearls",
      region: "Bengal & Varanasi Cluster",
      hours: "140+ Artisan Hours",
      desc: "Luminous metallic threadwork paired with genuine freshwater pearls for subtle evening radiance.",
    },
    {
      craft: "Kashmiri Aari & Resham",
      region: "Srinagar Master Artisans",
      hours: "90+ Artisan Hours",
      desc: "Delicate hook-needle botanical embroidery on handloom Tussar-Gicha and Matka silks.",
    },
  ];

  return (
    <div className="bg-[#12080C] text-[#FAF7F2] min-h-screen">
      {/* Ultra-Premium Dark Couture Hero (Obsidian Wine + Royal Emerald + 24K Gold) */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#2D0E1B] via-[#150A10] to-[#082926] border-b border-[#D4AF37]/40">
        <div className="pointer-events-none absolute -top-24 -right-24 w-96 h-96 rounded-full border border-[#D4AF37]/25 animate-float-slow" />
        <div className="pointer-events-none absolute bottom-10 left-10 w-64 h-64 rounded-full bg-[#D4AF37]/10 blur-3xl" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-28 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">
          <div className="lg:col-span-6 space-y-6">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[#D4AF37]/70 bg-black/35 text-[#F3E5AB] text-[11px] uppercase tracking-[0.24em]">
              <Crown className="w-3.5 h-3.5 text-[#D4AF37]" />
              Peacock Hue Exclusives • Couture Vault
            </span>
            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl leading-[1.08]">
              <span className="animate-shimmer-gold">
                Heirloom Hand-Embroidery.
              </span>
              <span className="block text-white mt-1.5">
                Royal Silk Crafted Once.
              </span>
            </h1>
            <p className="text-sm sm:text-base text-[#E7E0D6] leading-relaxed max-w-xl">
              An elevated couture house separate from everyday wear—uniting pure
              Katan &amp; Tussar silk with 140+ hours of master Zardosi, Kasab,
              and Freshwater Pearl handwork at half the weight of heavy bridal
              Kanjivarams.
            </p>
            <div className="pt-2 flex flex-wrap gap-3.5">
              <Link
                href="/customisation"
                className="animate-royal-glow inline-flex items-center gap-2 px-7 py-4 rounded-xl bg-gradient-to-r from-[#D4AF37] to-[#F3E5AB] text-[#1C1917] text-xs uppercase tracking-[0.18em] font-semibold hover:opacity-95 transition"
              >
                <Palette className="w-4 h-4" />
                Customise Your Own Saree
              </Link>
              <Link
                href="/contact?topic=Custom+Exclusives+Consultation"
                className="inline-flex items-center gap-2 px-7 py-4 rounded-xl border border-[#D4AF37]/70 text-[#F3E5AB] text-xs uppercase tracking-[0.18em] hover:bg-[#D4AF37]/10 transition"
              >
                <PhoneCall className="w-4 h-4" />
                Book a Stylist Call
              </Link>
            </div>
          </div>

          {/* 3-Card Royal Couture Collage */}
          <div className="lg:col-span-6 grid grid-cols-3 gap-3 sm:gap-4">
            <div className="rounded-2xl overflow-hidden border border-[#D4AF37]/60 aspect-[3/4] shadow-2xl">
              <img
                src="/images/sarees/crimson-zardosi.jpg"
                alt="Crimson Katan Zardosi"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="rounded-2xl overflow-hidden border border-[#D4AF37]/60 aspect-[3/4] shadow-2xl translate-y-5 animate-float-slow">
              <img
                src="/images/sarees/zardozi-macro.jpg"
                alt="Zardozi Macro Handwork"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="rounded-2xl overflow-hidden border border-[#D4AF37]/60 aspect-[3/4] shadow-2xl">
              <img
                src="/images/sarees/sapphire-kasab.jpg"
                alt="Sapphire Kasab Silk"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Royal Artisan Craft & Technique Strip */}
      <section className="bg-[#1A0D13] border-b border-[#D4AF37]/25">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <span className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.22em] text-[#D4AF37]">
              <Sparkles className="w-3.5 h-3.5" />
              Artisan Heritage &amp; Craftsmanship
            </span>
            <h2 className="mt-1 font-serif text-3xl text-white">
              Three Signature Hand-Embroidery Traditions
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {craftStories.map((c) => (
              <div
                key={c.craft}
                className="bg-[#231119] border border-[#D4AF37]/30 rounded-2xl p-6 space-y-3 hover:border-[#D4AF37]/70 transition"
              >
                <div className="flex items-center justify-between text-[11px] uppercase tracking-wider">
                  <span className="text-[#D4AF37] font-semibold">{c.region}</span>
                  <span className="px-2.5 py-0.5 rounded-full bg-[#D4AF37]/15 border border-[#D4AF37]/40 text-[#F3E5AB]">
                    {c.hours}
                  </span>
                </div>
                <h3 className="font-serif text-xl text-white">{c.craft}</h3>
                <p className="text-xs text-[#D6D3D1] leading-relaxed">{c.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Split-Screen Couture Timeline */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center bg-[#1A0D13] border border-[#D4AF37]/35 rounded-2xl overflow-hidden shadow-2xl">
          <div className="lg:col-span-5 aspect-[4/5] h-full">
            <img
              src="/images/sarees/ivory-kasab.jpg"
              alt="140+ Hours Artisan Craftsmanship"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="lg:col-span-7 p-8 sm:p-12 space-y-6">
            <div>
              <span className="text-xs uppercase tracking-[0.22em] text-[#D4AF37]">
                The Couture Difference
              </span>
              <h2 className="mt-1 font-serif text-3xl text-white">
                From Raw Pure Silk to 1-of-1 Heirloom
              </h2>
            </div>
            <div className="space-y-5 text-xs border-l-2 border-[#D4AF37] pl-5">
              <div>
                <p className="font-semibold text-[#F3E5AB]">
                  Week 1 • Pure Silk Certification &amp; Custom Dyeing
                </p>
                <p className="text-[#D6D3D1] mt-1">
                  Handloom Katan &amp; Tussar silk tested for purity and custom
                  dyed in small studio batches.
                </p>
              </div>
              <div>
                <p className="font-semibold text-[#F3E5AB]">
                  Weeks 2–4 • 140–160 Hours of Karigar Handwork
                </p>
                <p className="text-[#D6D3D1] mt-1">
                  Master artisans hand-stitch antique Zardosi, Dabka, Kasab, and
                  freshwater pearls—zero machine work.
                </p>
              </div>
              <div>
                <p className="font-semibold text-[#F3E5AB]">
                  Final Step • 1-of-1 Authenticity &amp; Keepsake Packaging
                </p>
                <p className="text-[#D6D3D1] mt-1">
                  Assigned a singular SKU never repeated again, packed in
                  unbleached muslin and shipped insured via Envia.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Exclusives Product Vault (5 Signature Pieces) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
        <div className="flex flex-wrap items-end justify-between gap-4 mb-10">
          <div>
            <span className="text-xs uppercase tracking-[0.22em] text-[#D4AF37]">
              1-of-1 Signature Exclusives ({exclusivesSarees.length} Pieces)
            </span>
            <h2 className="mt-1 font-serif text-3xl sm:text-4xl text-white">
              The Exclusives Couture Vault
            </h2>
          </div>
          <Link
            href="/collectives"
            className="text-xs uppercase tracking-[0.16em] text-[#F3E5AB] font-semibold hover:underline"
          >
            Visit Peacock Hue Collectives →
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7 text-[#1C1917]">
          {exclusivesSarees.map((saree) => (
            <SareeCard
              key={saree.id}
              saree={saree}
              countryCode={activeCountry.code}
              settings={db.settings}
            />
          ))}
        </div>
      </section>

      {/* Envia Insured Packaging & Global Delivery Strip */}
      <section className="bg-[#0B0508] text-[#FAF7F2] border-t border-[#D4AF37]/25">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 grid grid-cols-1 md:grid-cols-3 gap-6 text-xs">
          <div className="flex items-start gap-3">
            <Feather className="w-5 h-5 text-[#D4AF37] shrink-0 mt-0.5" />
            <div>
              <p className="font-serif text-base text-white">
                Weight-Calculated Shipping
              </p>
              <p className="text-[#A8A29E] mt-1">
                Every saree is weighed individually with a 150g protective
                keepsake box buffer for accurate Envia rates.
              </p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <PackageCheck className="w-5 h-5 text-[#D4AF37] shrink-0 mt-0.5" />
            <div>
              <p className="font-serif text-base text-white">
                Standard &amp; Express via Envia
              </p>
              <p className="text-[#A8A29E] mt-1">
                Choose between economical Standard or fastest Express insured air
                delivery at checkout.
              </p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <Globe2 className="w-5 h-5 text-[#D4AF37] shrink-0 mt-0.5" />
            <div>
              <p className="font-serif text-base text-white">
                India + 7 Global Regions
              </p>
              <p className="text-[#A8A29E] mt-1">
                Serving India (INR) and USA, Canada, UK, UAE, EU, Australia &amp;
                New Zealand (USD).
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
