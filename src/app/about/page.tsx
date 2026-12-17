import Link from "next/link";
import {
  Sparkles,
  Award,
  Feather,
  Scissors,
  Globe2,
  ShieldCheck,
  CheckCircle2,
  Lock,
} from "lucide-react";
import { ReviewsSection } from "@/components/ReviewsSection";

export default function AboutPage() {
  const steps = [
    {
      num: "01",
      title: "Pure Silk Selection",
      img: "/images/sarees/teal-resham.jpg",
      desc: "We source certified Mulberry, Katan, Matka, Tussar, and Crepe silks directly from heritage weaving clusters—chosen for fluid drape and breathable comfort.",
    },
    {
      num: "02",
      title: "Bespoke Hand Embroidery",
      img: "/images/sarees/zardozi-macro.jpg",
      desc: "Master artisans spend 40 to 160 hours hand-working Resham, Aari, Kasab, Dabka, Zardosi, and Badla motifs onto each individual saree.",
    },
    {
      num: "03",
      title: "1-of-1 Finishing & Tailoring",
      img: "/images/sarees/ivory-kasab.jpg",
      desc: "Every saree is assigned a unique SKU and never repeated. Before dispatch, our studio completes optional falls & pico, handcrafted tassels, or custom blouse tailoring.",
    },
    {
      num: "04",
      title: "Insured Global Dispatch",
      img: "/images/sarees/emerald-zardosi.jpg",
      desc: "Wrapped in unbleached muslin and luxury keepsake boxes, your saree ships insured via Envia across India (2–7 days) and worldwide to USA, Canada, UK, UAE, EU, Australia & New Zealand.",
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
      desc: "Crafted for modern Casual & Festive wear—all the richness of pure silk without the 1.2kg bridal stiffness.",
    },
    {
      icon: <Sparkles className="w-5 h-5 text-[#134E4A]" />,
      title: "Authentic Artisan Handwork",
      desc: "Zero machine embroidery. Every pearl, zardosi wire, and resham stitch is worked by hand.",
    },
    {
      icon: <Scissors className="w-5 h-5 text-[#134E4A]" />,
      title: "Optional Falls, Pico & Tassels",
      desc: "Add hand-finished falls & pico, handcrafted silk tassels, or custom blouse tailoring at checkout.",
    },
    {
      icon: <Globe2 className="w-5 h-5 text-[#134E4A]" />,
      title: "Seamless Global Checkout",
      desc: "Automatic INR pricing in India and USD worldwide with insured Envia Standard & Express delivery.",
    },
    {
      icon: <ShieldCheck className="w-5 h-5 text-[#134E4A]" />,
      title: "Protected 1-of-1 Checkout",
      desc: "Our 15-minute checkout reservation ensures two buyers can never accidentally purchase the same unique piece.",
    },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 space-y-20">
      {/* Quick Section Jump Links */}
      <div className="flex flex-wrap justify-center gap-2 text-[11px] uppercase tracking-[0.16em]">
        <a
          href="#about-us"
          className="px-4 py-2 rounded-full bg-white border border-[#D6C7B2] hover:border-[#134E4A]"
        >
          About Us
        </a>
        <a
          href="#how-we-work"
          className="px-4 py-2 rounded-full bg-white border border-[#D6C7B2] hover:border-[#134E4A]"
        >
          How We Work
        </a>
        <a
          href="#why-us"
          className="px-4 py-2 rounded-full bg-white border border-[#D6C7B2] hover:border-[#134E4A]"
        >
          Why Us
        </a>
        <a
          href="#guarantee"
          className="px-4 py-2 rounded-full bg-white border border-[#D6C7B2] hover:border-[#134E4A]"
        >
          What 1-of-1 Means
        </a>
        <a
          href="#reviews"
          className="px-4 py-2 rounded-full bg-white border border-[#D6C7B2] hover:border-[#134E4A]"
        >
          Patron Reviews
        </a>
      </div>

      {/* About Us — Rich Split Visual Hero */}
      <section
        id="about-us"
        className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center bg-white border border-[#E5DDD0] rounded-2xl p-6 sm:p-10"
      >
        <div className="lg:col-span-6 space-y-5">
          <span className="text-xs uppercase tracking-[0.22em] text-[#8C6D46]">
            About PeacockHue
          </span>
          <h1 className="font-serif text-4xl sm:text-5xl text-[#1C1917] leading-[1.12]">
            Pure Silk &amp; Hand Embroidery, Reimagined for Modern Occasions
          </h1>
          <p className="text-sm sm:text-base leading-relaxed text-[#57534E]">
            PeacockHue was founded with a simple observation: women love the
            authenticity of pure silk, yet don&apos;t want a heavy bridal
            Kanjivaram for every celebration or daytime gathering. We bridge
            that gap with feather-light, hand-embroidered pure silk sarees across{" "}
            <strong>Peacock Hue Collectives</strong> and{" "}
            <strong>Peacock Hue Exclusives</strong>—each crafted as a singular
            1-of-1 edition.
          </p>
          <div className="flex flex-wrap gap-3 pt-2 text-xs">
            <Link
              href="/collectives"
              className="px-6 py-3 rounded-xl bg-[#134E4A] text-white uppercase tracking-wider font-semibold"
            >
              Explore Collectives
            </Link>
            <Link
              href="/exclusives"
              className="px-6 py-3 rounded-xl bg-[#2B0F1A] text-[#F3E5AB] uppercase tracking-wider font-semibold"
            >
              Explore Exclusives
            </Link>
          </div>
        </div>

        <div className="lg:col-span-6 grid grid-cols-2 gap-4">
          <div className="rounded-xl overflow-hidden aspect-[4/5] border border-[#E5DDD0] shadow-md">
            <img
              src="/images/sarees/crimson-zardosi.jpg"
              alt="Crimson Zardosi Silk"
              className="w-full h-full object-cover object-top"
            />
          </div>
          <div className="rounded-xl overflow-hidden aspect-[4/5] border border-[#E5DDD0] shadow-md translate-y-4">
            <img
              src="/images/sarees/sapphire-kasab.jpg"
              alt="Sapphire Kasab Silk"
              className="w-full h-full object-cover object-top"
            />
          </div>
        </div>
      </section>

      {/* How We Work — With Visual Craft Photos */}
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
              className="bg-white border border-[#E5DDD0] rounded-2xl overflow-hidden flex flex-col"
            >
              <div className="aspect-[4/3] overflow-hidden bg-[#F3ECE1]">
                <img
                  src={s.img}
                  alt={s.title}
                  className="w-full h-full object-cover object-top"
                />
              </div>
              <div className="p-5 space-y-2">
                <span className="text-xs font-semibold text-[#134E4A] tracking-widest">
                  STEP {s.num}
                </span>
                <h3 className="font-serif text-xl text-[#1C1917]">{s.title}</h3>
                <p className="text-xs leading-relaxed text-[#57534E]">
                  {s.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Why Us — Loaded with Visual Craft Collage */}
      <section
        id="why-us"
        className="bg-[#F5EFE6] border border-[#E5DDD0] rounded-2xl p-8 sm:p-12 space-y-10"
      >
        <div className="text-center max-w-2xl mx-auto">
          <span className="text-xs uppercase tracking-[0.2em] text-[#8C6D46]">
            The PeacockHue Difference
          </span>
          <h2 className="mt-1 font-serif text-3xl text-[#1C1917]">
            Why Choose PeacockHue
          </h2>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {[
            { img: "/images/sarees/terracotta-aari.jpg", label: "Matka Aari" },
            { img: "/images/sarees/rose-mukaish.jpg", label: "Crepe Mukaish" },
            { img: "/images/sarees/mustard-aari.jpg", label: "Botanical Silk" },
            { img: "/images/sarees/noir-badla.jpg", label: "Noir Badla" },
          ].map((item) => (
            <div
              key={item.label}
              className="relative aspect-[4/5] rounded-xl overflow-hidden border border-[#D6C7B2]"
            >
              <img
                src={item.img}
                alt={item.label}
                className="w-full h-full object-cover object-top"
              />
              <span className="absolute bottom-2 left-2 right-2 text-center bg-black/70 text-[#F3E5AB] text-[10px] uppercase tracking-wider py-1 rounded-md">
                {item.label}
              </span>
            </div>
          ))}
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

      {/* Detailed 1-of-1 Information & Global Delivery Promise */}
      <section id="guarantee" className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-white border border-[#D4AF37]/50 rounded-2xl p-8 space-y-5">
          <span className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.2em] text-[#8C6D46] font-semibold">
            <Lock className="w-3.5 h-3.5 text-[#134E4A]" />
            What &ldquo;1-of-1 Unique Piece&rdquo; Means
          </span>
          <h3 className="font-serif text-2xl sm:text-3xl text-[#1C1917]">
            Our 1-of-1 Non-Repeating Guarantee
          </h3>
          <p className="text-xs leading-relaxed text-[#57534E]">
            Unlike mass-produced ethnicwear, every PeacockHue saree is created
            in a strict <strong>quantity of 1</strong>. Here is how we protect
            your exclusivity:
          </p>
          <ul className="space-y-3 text-xs text-[#44403C]">
            <li className="flex items-start gap-2.5">
              <CheckCircle2 className="w-4 h-4 text-[#134E4A] shrink-0 mt-0.5" />
              <span>
                <strong>Never Reproduced:</strong> Once a design is crafted and
                sold, we never weave or embroider the exact same combination
                again.
              </span>
            </li>
            <li className="flex items-start gap-2.5">
              <CheckCircle2 className="w-4 h-4 text-[#134E4A] shrink-0 mt-0.5" />
              <span>
                <strong>15-Minute Checkout Reservation Lock:</strong> The moment
                you proceed to Razorpay checkout, our backend locks that SKU for
                15 minutes so no other buyer can claim it simultaneously.
              </span>
            </li>
            <li className="flex items-start gap-2.5">
              <CheckCircle2 className="w-4 h-4 text-[#134E4A] shrink-0 mt-0.5" />
              <span>
                <strong>Permanent Sold Archive:</strong> After payment
                confirmation, the piece moves to our Sold Archive as proof of
                craftsmanship and rarity.
              </span>
            </li>
            <li className="flex items-start gap-2.5">
              <CheckCircle2 className="w-4 h-4 text-[#134E4A] shrink-0 mt-0.5" />
              <span>
                <strong>Pure Silk &amp; Muslin Keepsake:</strong> Delivered
                with individual SKU certification, 6.3m × 44&quot; saree + 80 cm
                blouse, and breathable muslin storage wrap.
              </span>
            </li>
          </ul>
        </div>

        <div className="bg-white border border-[#E5DDD0] rounded-2xl p-8 space-y-5 flex flex-col justify-between">
          <div className="space-y-4">
            <span className="text-xs uppercase tracking-[0.2em] text-[#8C6D46]">
              Worldwide Atelier Delivery via Envia
            </span>
            <h3 className="font-serif text-2xl sm:text-3xl text-[#1C1917]">
              Serving India &amp; 7 Global Regions
            </h3>
            <p className="text-xs leading-relaxed text-[#57534E]">
              Every saree is weighed individually with a 150g protective box
              buffer and shipped insured via <strong>Envia</strong> across{" "}
              <strong>India</strong> (INR) and{" "}
              <strong>
                USA, Canada, UK, UAE, EU, Australia &amp; New Zealand
              </strong>{" "}
              (USD).
            </p>
            <div className="rounded-xl overflow-hidden aspect-[16/9] border border-[#E5DDD0]">
              <img
                src="/images/sarees/ivory-kasab.jpg"
                alt="Global Silk Packaging"
                className="w-full h-full object-cover object-top"
              />
            </div>
          </div>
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
