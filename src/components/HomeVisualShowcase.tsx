"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ChevronLeft, ChevronRight, Crown, Sparkles } from "lucide-react";

const HERO_SLIDES = [
  {
    badge: "Peacock Hue Collectives • 1-of-1 Pure Silk",
    title: "Effortless Pure Silk, Hand-Embroidered for Modern Occasions.",
    subtitle:
      "Feather-light drapes for Casual Wear & Festive celebrations—without the weight of heavy bridal Kanjivarams. Crafted once, never repeated.",
    ctaLabel: "Shop Collectives",
    ctaHref: "/collectives",
    secondaryLabel: "Explore Exclusives",
    secondaryHref: "/exclusives",
    image: "/images/sarees/teal-resham.jpg",
    accentImage: "/images/sarees/terracotta-aari.jpg",
    bgClass: "bg-gradient-to-br from-[#0F3D3E] via-[#134E4A] to-[#0B2E2F]",
  },
  {
    badge: "Peacock Hue Collectives • Casual & Festive",
    title: "Handloom Matka, Crepe & Organza — Ready in 4 Minutes.",
    subtitle:
      "Curated for 25–35 modern buyers, bridesmaids, and thoughtful gifting—100% pure silk with custom hand embroidery.",
    ctaLabel: "Browse Collectives",
    ctaHref: "/collectives",
    secondaryLabel: "30-Sec AI Stylist",
    secondaryHref: "#ai-stylist",
    image: "/images/sarees/rose-mukaish.jpg",
    accentImage: "/images/sarees/mustard-aari.jpg",
    bgClass: "bg-gradient-to-br from-[#1C1917] via-[#134E4A] to-[#0B2E2F]",
  },
  {
    badge: "Need Bespoke Couture? • Peacock Hue Exclusives",
    title: "Step Into Our Royal 140-Hour Hand-Embroidered Vault.",
    subtitle:
      "Looking for heirloom Zardosi, Kasab & Pearls or a custom-dyed saree? Explore Peacock Hue Exclusives.",
    ctaLabel: "Enter Exclusives",
    ctaHref: "/exclusives",
    secondaryLabel: "Customise Your Saree",
    secondaryHref: "/customisation",
    image: "/images/sarees/crimson-zardosi.jpg",
    accentImage: "/images/sarees/zardozi-macro.jpg",
    bgClass: "bg-gradient-to-br from-[#2B0F1A] via-[#1C1917] to-[#0F3D3E]",
  },
];

const COLOUR_SWATCHES = [
  { name: "Deep Teal", img: "/images/sarees/teal-resham.jpg" },
  { name: "Emerald Green", img: "/images/sarees/emerald-zardosi.jpg" },
  { name: "Crimson Ruby", img: "/images/sarees/crimson-zardosi.jpg" },
  { name: "Ivory Gold", img: "/images/sarees/ivory-kasab.jpg" },
  { name: "Terracotta Rust", img: "/images/sarees/terracotta-aari.jpg" },
  { name: "Dusty Rose", img: "/images/sarees/rose-mukaish.jpg" },
  { name: "Sapphire Blue", img: "/images/sarees/sapphire-kasab.jpg" },
  { name: "Charcoal Black", img: "/images/sarees/noir-badla.jpg" },
];

export function HeroVisualCarousel() {
  const [idx, setIdx] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setIdx((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 6500);
    return () => clearInterval(timer);
  }, []);

  const slide = HERO_SLIDES[idx];

  return (
    <section className={`relative text-[#FAF7F2] overflow-hidden transition-colors duration-700 ${slide.bgClass}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16 lg:py-24 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
        <div className="lg:col-span-7 space-y-4 sm:space-y-6">
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-[#D4AF37]/60 bg-black/20 text-[#F3E5AB] text-[10px] sm:text-[11px] uppercase tracking-[0.2em]">
            <Sparkles className="w-3.5 h-3.5 text-[#D4AF37]" />
            {slide.badge}
          </span>
          <h1 className="font-serif text-3xl sm:text-5xl lg:text-6xl leading-[1.15] text-white">
            {slide.title}
          </h1>
          <p className="text-sm sm:text-base text-[#E7E0D6] max-w-2xl leading-relaxed">
            {slide.subtitle}
          </p>
          <div className="pt-2 flex flex-col sm:flex-row flex-wrap gap-3 sm:gap-4">
            <Link
              href={slide.ctaHref}
              className="w-full sm:w-auto text-center px-7 py-3.5 rounded-xl bg-[#D4AF37] text-[#1C1917] text-xs uppercase tracking-[0.18em] font-semibold hover:bg-[#E5C158] transition"
            >
              {slide.ctaLabel}
            </Link>
            <Link
              href={slide.secondaryHref}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl border border-[#F5EFE6]/50 text-[#FAF7F2] text-xs uppercase tracking-[0.18em] hover:bg-white/10 transition"
            >
              <Crown className="w-4 h-4 text-[#D4AF37]" />
              {slide.secondaryLabel}
            </Link>
          </div>

          {/* Carousel Controls */}
          <div className="pt-4 flex items-center gap-4">
            <button
              onClick={() =>
                setIdx((idx - 1 + HERO_SLIDES.length) % HERO_SLIDES.length)
              }
              className="p-2 rounded-full border border-white/25 hover:bg-white/10"
              aria-label="Previous slide"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <div className="flex gap-2">
              {HERO_SLIDES.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setIdx(i)}
                  className={`h-2 rounded-full transition-all ${
                    idx === i ? "w-8 bg-[#D4AF37]" : "w-2 bg-white/40"
                  }`}
                  aria-label={`Slide ${i + 1}`}
                />
              ))}
            </div>
            <button
              onClick={() => setIdx((idx + 1) % HERO_SLIDES.length)}
              className="p-2 rounded-full border border-white/25 hover:bg-white/10"
              aria-label="Next slide"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="lg:col-span-5 grid grid-cols-2 gap-4">
          <div className="rounded-2xl overflow-hidden border border-[#D4AF37]/40 aspect-[4/5] shadow-2xl translate-y-3">
            <img
              src={slide.image}
              alt={slide.title}
              className="w-full h-full object-cover object-top transition duration-700"
            />
          </div>
          <div className="rounded-2xl overflow-hidden border border-[#D4AF37]/40 aspect-[4/5] shadow-2xl -translate-y-3">
            <img
              src={slide.accentImage}
              alt="Silk Craft Detail"
              className="w-full h-full object-cover object-top transition duration-700"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

export function VisualColourAndLookbook() {
  const lookbook = [
    {
      label: "Daytime & Work Festive",
      title: "Casual Wear Silk",
      img: "/images/sarees/terracotta-aari.jpg",
      href: "/collectives?occasion=Casual+Wear",
    },
    {
      label: "Bridesmaids & Receptions",
      title: "Festive Signature",
      img: "/images/sarees/emerald-zardosi.jpg",
      href: "/exclusives",
    },
    {
      label: "25–35 Buyer Favourite",
      title: "Effortless Crepe & Organza",
      img: "/images/sarees/rose-mukaish.jpg",
      href: "/collectives",
    },
    {
      label: "Heirloom Craft",
      title: "140+ Hours Zardosi",
      img: "/images/sarees/zardozi-macro.jpg",
      href: "/exclusives",
    },
  ];

  return (
    <div className="space-y-16">
      {/* Visual Shop by Colour Swatch Strip (Tulsi Silks / Sudima style) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12">
        <div className="text-center mb-8">
          <span className="text-xs uppercase tracking-[0.2em] text-[#8C6D46]">
            Explore Cross-Category
          </span>
          <h2 className="mt-1 font-serif text-3xl text-[#1C1917]">
            Shop By Silk Shade
          </h2>
        </div>
        <div className="flex items-center justify-start sm:justify-center gap-5 overflow-x-auto pb-3">
          {COLOUR_SWATCHES.map((c) => (
            <Link
              key={c.name}
              href="/collectives"
              className="group flex flex-col items-center gap-2 shrink-0"
            >
              <div className="w-20 h-20 rounded-full overflow-hidden border-2 border-[#D6C7B2] group-hover:border-[#134E4A] group-hover:scale-105 transition shadow-sm">
                <img
                  src={c.img}
                  alt={c.name}
                  className="w-full h-full object-cover"
                />
              </div>
              <span className="text-[11px] font-medium text-[#44403C] group-hover:text-[#134E4A]">
                {c.name}
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* 4-Panel Editorial Lookbook Collage (Nadah / Sudima style) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-8">
          <span className="text-xs uppercase tracking-[0.2em] text-[#8C6D46]">
            Editorial Lookbook
          </span>
          <h2 className="mt-1 font-serif text-3xl text-[#1C1917]">
            Draped For Every Moment
          </h2>
        </div>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {lookbook.map((item) => (
            <Link
              key={item.title}
              href={item.href}
              className="group relative aspect-[3/4] rounded-2xl overflow-hidden border border-[#E5DDD0] shadow-sm"
            >
              <img
                src={item.img}
                alt={item.title}
                className="w-full h-full object-cover group-hover:scale-105 transition duration-700"
              />
              <div className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-white/90 text-[#1C1917] text-[10px] font-semibold shadow">
                • Shop This Drape
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent flex flex-col justify-end p-5">
                <span className="text-[10px] uppercase tracking-[0.2em] text-[#D4AF37]">
                  {item.label}
                </span>
                <h3 className="font-serif text-lg sm:text-xl text-white mt-0.5">
                  {item.title}
                </h3>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
