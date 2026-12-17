"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { Globe, Menu, X, ChevronDown, Heart } from "lucide-react";
import { useState } from "react";
import { SUPPORTED_COUNTRIES, type CountryInfo } from "@/lib/pricing";
import { openBagDrawer } from "@/components/BagDrawer";

export function SiteHeader({ activeCountry }: { activeCountry: CountryInfo }) {
  const router = useRouter();
  const [menuOpen, setMenuOpen] = useState(false);
  const [shopOpen, setShopOpen] = useState(false);
  const [aboutOpen, setAboutOpen] = useState(false);
  const [switching, setSwitching] = useState(false);

  async function handleCountryChange(countryCode: string) {
    setSwitching(true);
    await fetch("/api/region", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ countryCode }),
    });
    setSwitching(false);
    router.refresh();
  }

  return (
    <header className="sticky top-0 z-40 border-b border-[#E5DDD0] bg-[#FAF7F2]/95 backdrop-blur-md">
      {/* Slim Geo-IP Announcement Bar */}
      <div className="bg-[#134E4A] text-[#F5EFE6] text-[11px] py-1.5 px-4 text-center tracking-wide">
        <span>{activeCountry.shippingBanner}</span>
        <span className="hidden sm:inline text-[#D4AF37] ml-2">
          • IP Region: {activeCountry.name} ({activeCountry.currency}) • Shipped via Envia
        </span>
        <Link href="/policies#shipping" className="ml-3 underline text-[#F3E5AB] hover:text-white">
          How IP &amp; Shipping Work
        </Link>
      </div>

      {/* Single Clean Navigation Bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-4">
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="lg:hidden p-2 text-[#1C1917]"
          aria-label="Toggle Menu"
        >
          {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>

        {/* Brand Logo */}
        <Link href="/" className="flex flex-col items-start">
          <span className="font-serif text-2xl sm:text-3xl tracking-[0.14em] text-[#1C1917] font-semibold">
            PEACOCKHUE
          </span>
          <span className="text-[10px] tracking-[0.26em] uppercase text-[#8C6D46]">
            Pure Silk • 1-of-1 Atelier
          </span>
        </Link>

        {/* Single-Row Desktop Nav with Clean Shop Sub-Menu */}
        <nav className="hidden lg:flex items-center gap-8 text-xs uppercase tracking-[0.16em] text-[#44403C]">
          <div
            className="relative"
            onMouseEnter={() => setShopOpen(true)}
            onMouseLeave={() => setShopOpen(false)}
          >
            <Link
              href="/collections"
              className="inline-flex items-center gap-1 py-2 hover:text-[#134E4A] transition"
            >
              Collections
              <ChevronDown className="w-3.5 h-3.5" />
            </Link>

            {shopOpen && (
              <div className="absolute left-0 top-full w-60 bg-[#FAF7F2] border border-[#E5DDD0] rounded-xl shadow-xl py-2.5 z-50">
                <Link
                  href="/collectives"
                  onClick={() => setShopOpen(false)}
                  className="block px-4 py-2 text-[11px] font-medium hover:bg-[#F3ECE1] hover:text-[#134E4A]"
                >
                  Peacock Hue Collectives
                </Link>
                <Link
                  href="/exclusives"
                  onClick={() => setShopOpen(false)}
                  className="block px-4 py-2 text-[11px] font-medium text-[#7C2D12] hover:bg-[#F3ECE1]"
                >
                  Peacock Hue Exclusives
                </Link>
                <Link
                  href="/collectives?occasion=Casual+Wear"
                  onClick={() => setShopOpen(false)}
                  className="block px-4 py-2 text-[11px] hover:bg-[#F3ECE1] hover:text-[#134E4A]"
                >
                  Casual Wear Silk
                </Link>
                <Link
                  href="/collectives?occasion=Festive"
                  onClick={() => setShopOpen(false)}
                  className="block px-4 py-2 text-[11px] hover:bg-[#F3ECE1] hover:text-[#134E4A]"
                >
                  Festive Silk
                </Link>
                <Link
                  href="/collections"
                  onClick={() => setShopOpen(false)}
                  className="block px-4 py-2 text-[11px] hover:bg-[#F3ECE1] hover:text-[#134E4A]"
                >
                  Search All Sarees
                </Link>
                <Link
                  href="/collections?status=sold"
                  onClick={() => setShopOpen(false)}
                  className="block px-4 py-2 text-[11px] text-[#8C6D46] hover:bg-[#F3ECE1]"
                >
                  Sold Archive
                </Link>
              </div>
            )}
          </div>

          <Link href="/collectives" className="hover:text-[#134E4A] transition">
            Collectives
          </Link>
          <Link href="/exclusives" className="text-[#7C2D12] font-semibold hover:text-[#134E4A] transition">
            Exclusives
          </Link>

          <div
            className="relative"
            onMouseEnter={() => setAboutOpen(true)}
            onMouseLeave={() => setAboutOpen(false)}
          >
            <Link
              href="/about"
              className="inline-flex items-center gap-1 py-2 hover:text-[#134E4A] transition"
            >
              About
              <ChevronDown className="w-3.5 h-3.5" />
            </Link>

            {aboutOpen && (
              <div className="absolute left-0 top-full w-56 bg-[#FAF7F2] border border-[#E5DDD0] rounded-xl shadow-xl py-2.5 z-50">
                <Link
                  href="/about#about-us"
                  onClick={() => setAboutOpen(false)}
                  className="block px-4 py-2 text-[11px] hover:bg-[#F3ECE1] hover:text-[#134E4A]"
                >
                  About Us
                </Link>
                <Link
                  href="/about#how-we-work"
                  onClick={() => setAboutOpen(false)}
                  className="block px-4 py-2 text-[11px] hover:bg-[#F3ECE1] hover:text-[#134E4A]"
                >
                  How We Work
                </Link>
                <Link
                  href="/about#why-us"
                  onClick={() => setAboutOpen(false)}
                  className="block px-4 py-2 text-[11px] hover:bg-[#F3ECE1] hover:text-[#134E4A]"
                >
                  Why Us
                </Link>
                <Link
                  href="/about#guarantee"
                  onClick={() => setAboutOpen(false)}
                  className="block px-4 py-2 text-[11px] hover:bg-[#F3ECE1] hover:text-[#134E4A]"
                >
                  1-of-1 Guarantee &amp; Global
                </Link>
                <Link
                  href="/craftsmanship"
                  onClick={() => setAboutOpen(false)}
                  className="block px-4 py-2 text-[11px] text-[#8C6D46] hover:bg-[#F3ECE1]"
                >
                  Artisan Craftsmanship
                </Link>
              </div>
            )}
          </div>
          <Link href="/customisation" className="hover:text-[#134E4A] transition">
            Customisation
          </Link>
          <Link href="/reviews" className="hover:text-[#134E4A] transition">
            Reviews
          </Link>
          <Link href="/faq" className="hover:text-[#134E4A] transition">
            FAQ
          </Link>
          <Link href="/b2b" className="hover:text-[#134E4A] transition">
            B2B
          </Link>
          <Link href="/contact" className="hover:text-[#134E4A] transition">
            Contact
          </Link>
        </nav>

        {/* Geo-IP Country / Currency Switcher + Account/Saved */}
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={() => openBagDrawer("bag")}
            className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-md border border-[#D6C7B2] bg-white text-xs text-[#1C1917] hover:border-[#134E4A] transition"
            title="Open Saved Bag & Favourites"
          >
            <Heart className="w-3.5 h-3.5 text-[#134E4A]" />
            <span className="hidden sm:inline">Bag / Saved</span>
          </button>
          <Globe className="w-4 h-4 text-[#8C6D46] hidden sm:block" />
          <select
            aria-label="Test Visitor Country IP & Currency"
            title="Test how the site looks from different country IPs"
            disabled={switching}
            value={activeCountry.code}
            onChange={(e) => handleCountryChange(e.target.value)}
            className="bg-[#F3ECE1] border border-[#D6C7B2] text-xs rounded-md px-2.5 py-1.5 text-[#1C1917] focus:outline-none focus:border-[#134E4A]"
          >
            {SUPPORTED_COUNTRIES.map((c) => (
              <option key={c.code} value={c.code}>
                IP: {c.name} ({c.currency})
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Mobile Nav */}
      {menuOpen && (
        <div className="lg:hidden border-t border-[#E5DDD0] bg-[#FAF7F2] px-6 py-4 flex flex-col gap-3 text-xs uppercase tracking-wider">
          <Link href="/collections" onClick={() => setMenuOpen(false)}>
            All 1-of-1 Sarees
          </Link>
          <Link href="/collectives" onClick={() => setMenuOpen(false)}>
            Peacock Hue Collectives
          </Link>
          <Link href="/exclusives" onClick={() => setMenuOpen(false)} className="text-[#7C2D12] font-semibold">
            Peacock Hue Exclusives
          </Link>
          <Link href="/collections?occasion=Casual+Wear" onClick={() => setMenuOpen(false)}>
            Casual Wear
          </Link>
          <Link href="/collections?occasion=Festive" onClick={() => setMenuOpen(false)}>
            Festive
          </Link>
          <Link href="/customisation" onClick={() => setMenuOpen(false)}>
            Customisation
          </Link>
          <Link href="/about#about-us" onClick={() => setMenuOpen(false)}>
            About Us
          </Link>
          <Link href="/about#how-we-work" onClick={() => setMenuOpen(false)}>
            How We Work
          </Link>
          <Link href="/about#why-us" onClick={() => setMenuOpen(false)}>
            Why Us
          </Link>
          <Link href="/reviews" onClick={() => setMenuOpen(false)}>
            Reviews
          </Link>
          <Link href="/faq" onClick={() => setMenuOpen(false)}>
            FAQ
          </Link>
          <Link href="/b2b" onClick={() => setMenuOpen(false)}>
            B2B
          </Link>
          <Link href="/contact" onClick={() => setMenuOpen(false)}>
            Contact
          </Link>
        </div>
      )}
    </header>
  );
}
