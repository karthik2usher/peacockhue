import Link from "next/link";
import { readDb } from "@/lib/db";
import { getActiveCountry } from "@/lib/geo";
import { SareeCard } from "@/components/SareeCard";
import { Crown, Sparkles, Feather, PhoneCall, Palette } from "lucide-react";

export const dynamic = "force-dynamic";

export default async function ExclusivesPage() {
  const db = await readDb();
  const activeCountry = await getActiveCountry();

  const exclusivesSarees = db.sarees.filter(
    (s) =>
      s.brand === "Exclusives" &&
      (s.status !== "sold" || db.settings.showSoldArchive)
  );

  return (
    <div className="bg-[#12090D] text-[#FAF7F2] min-h-screen">
      {/* Royal Animated Hero */}
      <section className="relative overflow-hidden border-b border-[#D4AF37]/30 bg-gradient-to-br from-[#2B0F1A] via-[#170D14] to-[#0B2E2F]">
        {/* Floating Ornamental Mandala Motion Graphics */}
        <div className="pointer-events-none absolute -top-24 -right-24 w-96 h-96 rounded-full border border-[#D4AF37]/20 animate-float-slow" />
        <div className="pointer-events-none absolute top-16 right-16 w-56 h-56 rounded-full border border-[#D4AF37]/15 animate-float-slow" />
        <div className="pointer-events-none absolute -bottom-20 -left-20 w-80 h-80 rounded-full bg-[#D4AF37]/5 blur-3xl" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-28 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">
          <div className="lg:col-span-7">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[#D4AF37]/60 bg-[#2B0F1A]/80 text-[#F3E5AB] text-[11px] uppercase tracking-[0.22em]">
              <Crown className="w-3.5 h-3.5 text-[#D4AF37]" />
              Peacock Hue Exclusives • Couture Atelier
            </span>
            <h1 className="mt-6 font-serif text-4xl sm:text-5xl lg:text-6xl leading-[1.1]">
              <span className="animate-shimmer-gold">Heirloom Hand-Embroidery</span>
              <span className="block text-white mt-1">
                Crafted Once. Never Repeated.
              </span>
            </h1>
            <p className="mt-6 text-sm sm:text-base text-[#E7E0D6] max-w-2xl leading-relaxed">
              Our royal signature line—featuring 140+ hours of hand-worked
              Zardosi, Kasab, Dabka, and Freshwater Pearls on pure Katan &amp;
              Tussar silk. Commanding bridal &amp; reception presence at half
              the weight of a traditional Kanjivaram.
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                href="/customisation"
                className="animate-royal-glow inline-flex items-center gap-2 px-7 py-3.5 rounded-xl bg-[#D4AF37] text-[#1C1917] text-xs uppercase tracking-[0.18em] font-semibold hover:bg-[#E5C158] transition"
              >
                <Palette className="w-4 h-4" />
                Customise Your Own Saree
              </Link>
              <Link
                href="/contact?topic=Custom+Exclusives+Consultation"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl border border-[#D4AF37]/60 text-[#F3E5AB] text-xs uppercase tracking-[0.18em] hover:bg-[#D4AF37]/10 transition"
              >
                <PhoneCall className="w-4 h-4" />
                Book a Stylist Call
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5 grid grid-cols-2 gap-4">
            <div className="rounded-2xl overflow-hidden border border-[#D4AF37]/50 aspect-[4/5] shadow-2xl animate-float-slow">
              <img
                src="/images/sarees/ivory-kasab.jpg"
                alt="Exclusives Ivory Kasab"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="rounded-2xl overflow-hidden border border-[#D4AF37]/50 aspect-[4/5] shadow-2xl translate-y-6">
              <img
                src="/images/sarees/emerald-zardosi.jpg"
                alt="Exclusives Emerald Zardosi"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Unique USP Strip */}
      <section className="border-b border-[#D4AF37]/20 bg-[#1B0D14]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 grid grid-cols-1 md:grid-cols-3 gap-6 text-xs">
          <div className="p-5 rounded-xl border border-[#D4AF37]/25 bg-[#24111A]">
            <Sparkles className="w-5 h-5 text-[#D4AF37] mb-2" />
            <h2 className="font-serif text-lg text-white">
              140+ Hours of Pure Handwork
            </h2>
            <p className="mt-1 text-[#D6D3D1] leading-relaxed">
              Every motif is hand-stitched by master zardosi &amp; kasab
              karigars—zero machine embroidery.
            </p>
          </div>
          <div className="p-5 rounded-xl border border-[#D4AF37]/25 bg-[#24111A]">
            <Feather className="w-5 h-5 text-[#D4AF37] mb-2" />
            <h2 className="font-serif text-lg text-white">
              50% Lighter Than Bridal Kanjivaram
            </h2>
            <p className="mt-1 text-[#D6D3D1] leading-relaxed">
              Regal silhouette and couture shimmer without heavy 1.2kg zari
              stiffness—effortless to carry all night.
            </p>
          </div>
          <div className="p-5 rounded-xl border border-[#D4AF37]/25 bg-[#24111A]">
            <Palette className="w-5 h-5 text-[#D4AF37] mb-2" />
            <h2 className="font-serif text-lg text-white">
              Bespoke Colour &amp; Embroidery
            </h2>
            <p className="mt-1 text-[#D6D3D1] leading-relaxed">
              Commission a brand-new colour palette, embroidery pattern, custom
              blouse, falls/pico, and tassels.
            </p>
          </div>
        </div>
      </section>

      {/* Exclusives Sarees Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="flex flex-wrap items-end justify-between gap-4 mb-10">
          <div>
            <span className="text-xs uppercase tracking-[0.2em] text-[#D4AF37]">
              Signature 1-of-1 Vault
            </span>
            <h2 className="mt-1 font-serif text-3xl sm:text-4xl text-white">
              Available Exclusives Pieces
            </h2>
          </div>
          <Link
            href="/collections?brand=Collectives"
            className="text-xs uppercase tracking-[0.16em] text-[#D4AF37] hover:underline"
          >
            View Peacock Hue Collectives →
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
    </div>
  );
}
