import Link from "next/link";
import {
  Sparkles,
  Award,
  Feather,
  Scissors,
  Globe2,
  ShieldCheck,
  CheckCircle2,
} from "lucide-react";
import { ReviewsSection } from "@/components/ReviewsSection";

export default function AboutPage() {
  const steps = [
    {
      num: "01",
      title: "Pure Silk Selection",
      desc: "We source certified Mulberry, Katan, Matka, Tussar, and Crepe silks directly from heritage weaving clusters—chosen for fluid drape and breathable comfort.",
    },
    {
      num: "02",
      title: "Bespoke Hand Embroidery",
      desc: "Master artisans spend 40 to 160 hours hand-working Resham, Aari, Kasab, Dabka, Zardosi, and Badla motifs onto each individual saree.",
    },
    {
      num: "03",
      title: "1-of-1 Finishing & Tailoring",
      desc: "Every saree is assigned a unique SKU and never repeated. Before dispatch, our studio completes optional fall & pico, handcrafted tassels, or custom blouse tailoring.",
    },
    {
      num: "04",
      title: "Insured Global Dispatch",
      desc: "Wrapped in unbleached muslin and luxury keepsake boxes, your saree ships insured across India (3–5 days) and worldwide to USA, Canada, UK, UAE, EU & Australia.",
    },
  ];

  const whyUs = [
    {
      icon: <Award className="w-5 h-5 text-[#134E4A]" />,
      title: "Strictly 1-of-1 (Never Repeated)",
      desc: "Once a saree is claimed, it moves permanently to our Sold Archive. You will never see your exact design on anyone else.",
    },
    {
      icon: <Feather className="w-5 h-5 text-[#134E4A]" />,
      title: "Lighter Than Heavy Kanjivarams",
      desc: "Crafted for modern Casual & Party Wear—all the richness of pure silk without the 1.2kg bridal stiffness.",
    },
    {
      icon: <Sparkles className="w-5 h-5 text-[#134E4A]" />,
      title: "Authentic Artisan Handwork",
      desc: "Zero machine embroidery. Every pearl, zardosi wire, and resham stitch is worked by hand.",
    },
    {
      icon: <Scissors className="w-5 h-5 text-[#134E4A]" />,
      title: "Optional Fall, Pico & Tassels",
      desc: "Add hand-finished fall & pico, handcrafted silk tassels, or custom blouse tailoring at checkout for an additional charge.",
    },
    {
      icon: <Globe2 className="w-5 h-5 text-[#134E4A]" />,
      title: "Seamless Global Checkout",
      desc: "Automatic INR pricing in India and USD worldwide with insured express delivery.",
    },
    {
      icon: <ShieldCheck className="w-5 h-5 text-[#134E4A]" />,
      title: "Protected 1-of-1 Checkout",
      desc: "Our 15-minute checkout reservation ensures two buyers can never accidentally purchase the same unique piece.",
    },
  ];

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14 space-y-20">
      {/* Quick Section Jump Links */}
      <div className="flex flex-wrap justify-center gap-2 text-[11px] uppercase tracking-[0.16em]">
        <a href="#about-us" className="px-4 py-2 rounded-full bg-white border border-[#D6C7B2] hover:border-[#134E4A]">
          About Us
        </a>
        <a href="#how-we-work" className="px-4 py-2 rounded-full bg-white border border-[#D6C7B2] hover:border-[#134E4A]">
          How We Work
        </a>
        <a href="#why-us" className="px-4 py-2 rounded-full bg-white border border-[#D6C7B2] hover:border-[#134E4A]">
          Why Us
        </a>
        <a href="#guarantee" className="px-4 py-2 rounded-full bg-white border border-[#D6C7B2] hover:border-[#134E4A]">
          1-of-1 Guarantee &amp; Global Reach
        </a>
        <a href="#reviews" className="px-4 py-2 rounded-full bg-white border border-[#D6C7B2] hover:border-[#134E4A]">
          Patron Reviews
        </a>
      </div>

      {/* About Us */}
      <section id="about-us" className="text-center max-w-3xl mx-auto">
        <span className="text-xs uppercase tracking-[0.22em] text-[#8C6D46]">
          About PeacockHue
        </span>
        <h1 className="mt-2 font-serif text-4xl sm:text-5xl text-[#1C1917]">
          Pure Silk &amp; Hand Embroidery, Reimagined for Modern Occasions
        </h1>
        <p className="mt-5 text-sm sm:text-base leading-relaxed text-[#57534E]">
          PeacockHue was founded with a simple observation: women love the
          authenticity of pure silk, yet don&apos;t want a heavy bridal
          Kanjivaram for every celebration or daytime gathering. We bridge that
          gap with feather-light, hand-embroidered pure silk sarees across{" "}
          <strong>Casual Wear</strong> and <strong>Party Wear</strong>—each
          crafted as a singular 1-of-1 edition.
        </p>
      </section>

      {/* How We Work */}
      <section id="how-we-work">
        <div className="text-center mb-10">
          <span className="text-xs uppercase tracking-[0.2em] text-[#8C6D46]">
            Atelier Process
          </span>
          <h2 className="mt-1 font-serif text-3xl text-[#1C1917]">
            How We Work
          </h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((s) => (
            <div
              key={s.num}
              className="bg-white border border-[#E5DDD0] rounded-2xl p-6 space-y-3"
            >
              <span className="text-xs font-semibold text-[#134E4A] tracking-widest">
                STEP {s.num}
              </span>
              <h3 className="font-serif text-xl text-[#1C1917]">{s.title}</h3>
              <p className="text-xs leading-relaxed text-[#57534E]">{s.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Why Us */}
      <section
        id="why-us"
        className="bg-[#F5EFE6] border border-[#E5DDD0] rounded-2xl p-8 sm:p-12"
      >
        <div className="text-center mb-10">
          <span className="text-xs uppercase tracking-[0.2em] text-[#8C6D46]">
            The PeacockHue Difference
          </span>
          <h2 className="mt-1 font-serif text-3xl text-[#1C1917]">
            Why Choose PeacockHue
          </h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {whyUs.map((item) => (
            <div
              key={item.title}
              className="bg-white border border-[#EAE2D6] rounded-xl p-5 space-y-2"
            >
              <div className="flex items-center gap-2.5">
                {item.icon}
                <h3 className="font-serif text-lg text-[#1C1917]">
                  {item.title}
                </h3>
              </div>
              <p className="text-xs leading-relaxed text-[#57534E]">
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Other Highlights: 1-of-1 Guarantee, Global Reach & Concierge */}
      <section id="guarantee" className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="bg-white border border-[#E5DDD0] rounded-2xl p-8 space-y-4">
          <span className="text-xs uppercase tracking-[0.2em] text-[#8C6D46]">
            Authenticity &amp; Standards
          </span>
          <h3 className="font-serif text-2xl text-[#1C1917]">
            Our 1-of-1 Pure Silk Guarantee
          </h3>
          <ul className="space-y-2.5 text-xs text-[#57534E]">
            <li className="flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 text-[#134E4A] shrink-0 mt-0.5" />
              Every saree is crafted in a single edition of 1—never reproduced.
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 text-[#134E4A] shrink-0 mt-0.5" />
              Standard Range (₹15k–₹25k) &amp; Premium Range (₹40k+) transparently
              categorised by embroidery hours.
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 text-[#134E4A] shrink-0 mt-0.5" />
              Optional hand-finished fall &amp; pico, handcrafted tassels, and
              custom blouse tailoring available at checkout.
            </li>
          </ul>
        </div>

        <div className="bg-white border border-[#E5DDD0] rounded-2xl p-8 space-y-4">
          <span className="text-xs uppercase tracking-[0.2em] text-[#8C6D46]">
            Worldwide Atelier Delivery
          </span>
          <h3 className="font-serif text-2xl text-[#1C1917]">
            Serving India &amp; 6 Global Regions
          </h3>
          <p className="text-xs leading-relaxed text-[#57534E]">
            We deliver insured across <strong>India</strong> (3–5 days in INR)
            and via express air courier to <strong>USA, Canada, UK, UAE, EU,
            and Australia</strong> (5–8 days in USD).
          </p>
          <div className="pt-2 flex flex-wrap gap-3 text-xs">
            <Link
              href="/faq"
              className="px-4 py-2 rounded-lg border border-[#D6C7B2] hover:border-[#134E4A]"
            >
              Read FAQs
            </Link>
            <Link
              href="/contact"
              className="px-4 py-2 rounded-lg border border-[#D6C7B2] hover:border-[#134E4A]"
            >
              Contact Atelier
            </Link>
            <Link
              href="/b2b"
              className="px-4 py-2 rounded-lg border border-[#D6C7B2] hover:border-[#134E4A]"
            >
              B2B &amp; Stockists
            </Link>
          </div>
        </div>
      </section>

      {/* Patron Reviews */}
      <div id="reviews">
        <ReviewsSection />
      </div>
    </div>
  );
}
