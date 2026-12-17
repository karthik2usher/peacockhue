import Link from "next/link";
import { readDb } from "@/lib/db";
import { getActiveCountry } from "@/lib/geo";
import { SareeCard } from "@/components/SareeCard";
import {
  Crown,
  Sparkles,
  Feather,
  PhoneCall,
  Palette,
  PackageCheck,
  Globe2,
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
    <div className="bg-[#FAF7F2] text-[#1C1917] min-h-screen">
      {/* Sudima-Inspired Editorial Craft Hero (Warm, Royal & Storytelling) */}
      <section className="relative overflow-hidden bg-gradient-to-r from-[#2B0F1A] via-[#3A1422] to-[#134E4A] text-[#FAF7F2] border-b border-[#D4AF37]/40">
        <div className="pointer-events-none absolute -top-24 -right-24 w-96 h-96 rounded-full border border-[#D4AF37]/20 animate-float-slow" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 space-y-5">
            <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full border border-[#D4AF37]/60 bg-black/25 text-[#F3E5AB] text-[11px] uppercase tracking-[0.22em]">
              <Crown className="w-3.5 h-3.5 text-[#D4AF37]" />
              Peacock Hue Exclusives • Handcrafted Couture
            </span>
            <h1 className="font-serif text-4xl sm:text-5xl leading-[1.12]">
              <span className="animate-shimmer-gold">
                Hand-Embroidered Pure Silk,
              </span>
              <span className="block text-white mt-1">
                Woven &amp; Stitched to Move With You.
              </span>
            </h1>
            <p className="text-sm sm:text-base text-[#E7E0D6] leading-relaxed max-w-xl">
              Inspired by timeless Indian handloom storytelling—each Peacock Hue
              Exclusives saree unites pure Katan &amp; Tussar silk with 140+
              hours of heirloom hand embroidery, at half the weight of heavy
              bridal Kanjivarams.
            </p>
            <div className="pt-2 flex flex-wrap gap-3">
              <Link
                href="/customisation"
                className="animate-royal-glow inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#D4AF37] text-[#1C1917] text-xs uppercase tracking-[0.16em] font-semibold hover:bg-[#E5C158] transition"
              >
                <Palette className="w-4 h-4" />
                Customise Colour &amp; Embroidery
              </Link>
              <Link
                href="/contact?topic=Custom+Exclusives+Consultation"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl border border-[#F3E5AB]/50 text-[#F3E5AB] text-xs uppercase tracking-[0.16em] hover:bg-white/10 transition"
              >
                <PhoneCall className="w-4 h-4" />
                Book a Stylist Call
              </Link>
            </div>
          </div>

          {/* 3-Card Editorial Craft Collage */}
          <div className="lg:col-span-6 grid grid-cols-3 gap-3 sm:gap-4">
            <div className="rounded-xl overflow-hidden border border-[#D4AF37]/40 aspect-[3/4] shadow-xl">
              <img
                src="/images/sarees/crimson-zardosi.jpg"
                alt="Crimson Katan Zardosi"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="rounded-xl overflow-hidden border border-[#D4AF37]/40 aspect-[3/4] shadow-xl translate-y-4">
              <img
                src="/images/sarees/zardozi-macro.jpg"
                alt="Zardozi Macro Handwork"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="rounded-xl overflow-hidden border border-[#D4AF37]/40 aspect-[3/4] shadow-xl">
              <img
                src="/images/sarees/sapphire-kasab.jpg"
                alt="Sapphire Kasab Silk"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Sudima-Style Artisan Craft & Technique Strip */}
      <section className="bg-[#F5EFE6] border-b border-[#E5DDD0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="text-center max-w-2xl mx-auto mb-8">
            <span className="text-xs uppercase tracking-[0.2em] text-[#8C6D46]">
              Artisan Heritage &amp; Craftsmanship
            </span>
            <h2 className="mt-1 font-serif text-3xl text-[#1C1917]">
              Three Signature Hand-Embroidery Traditions
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {craftStories.map((c) => (
              <div
                key={c.craft}
                className="bg-white border border-[#E5DDD0] rounded-2xl p-6 space-y-2.5"
              >
                <div className="flex items-center justify-between text-[11px] uppercase tracking-wider">
                  <span className="text-[#134E4A] font-semibold">{c.region}</span>
                  <span className="px-2.5 py-0.5 rounded-full bg-[#2B0F1A] text-[#F3E5AB]">
                    {c.hours}
                  </span>
                </div>
                <h3 className="font-serif text-xl text-[#1C1917]">{c.craft}</h3>
                <p className="text-xs text-[#57534E] leading-relaxed">{c.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Split-Screen Story & Craftsmanship Timeline */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center bg-white border border-[#E5DDD0] rounded-2xl overflow-hidden">
          <div className="lg:col-span-5 aspect-[4/5] h-full">
            <img
              src="/images/sarees/zardozi-macro.jpg"
              alt="140+ Hours Artisan Craftsmanship"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="lg:col-span-7 p-8 sm:p-10 space-y-6">
            <div>
              <span className="text-xs uppercase tracking-[0.2em] text-[#8C6D46]">
                Why Exclusives Are Priced ₹43k – ₹56k
              </span>
              <h2 className="mt-1 font-serif text-3xl text-[#1C1917]">
                From Raw Pure Silk to 1-of-1 Heirloom
              </h2>
            </div>
            <div className="space-y-4 text-xs border-l-2 border-[#D4AF37] pl-5">
              <div>
                <p className="font-semibold text-[#134E4A]">
                  Week 1 • Pure Silk Certification &amp; Dyeing
                </p>
                <p className="text-[#57534E] mt-0.5">
                  Handloom Katan &amp; Tussar silk tested for purity and custom
                  dyed in small batches.
                </p>
              </div>
              <div>
                <p className="font-semibold text-[#134E4A]">
                  Weeks 2–4 • 140–160 Hours of Karigar Handwork
                </p>
                <p className="text-[#57534E] mt-0.5">
                  Master artisans hand-stitch antique Zardosi, Dabka, Kasab, and
                  freshwater pearls—zero machine work.
                </p>
              </div>
              <div>
                <p className="font-semibold text-[#134E4A]">
                  Final Step • 1-of-1 Authenticity &amp; Keepsake Packaging
                </p>
                <p className="text-[#57534E] mt-0.5">
                  Assigned a singular SKU never repeated again, packed in
                  unbleached muslin and shipped insured via Envia.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Exclusives Product Vault (5 Signature Pieces) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="flex flex-wrap items-end justify-between gap-4 mb-10">
          <div>
            <span className="text-xs uppercase tracking-[0.2em] text-[#8C6D46]">
              1-of-1 Signature Exclusives ({exclusivesSarees.length} Pieces)
            </span>
            <h2 className="mt-1 font-serif text-3xl sm:text-4xl text-[#1C1917]">
              Curated Exclusives Collection
            </h2>
          </div>
          <Link
            href="/collectives"
            className="text-xs uppercase tracking-[0.16em] text-[#134E4A] font-semibold hover:underline"
          >
            Switch to Peacock Hue Collectives →
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">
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
      <section className="bg-[#1C1917] text-[#FAF7F2] border-t border-[#292524]">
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
