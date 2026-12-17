"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Globe,
  Menu,
  X,
  ChevronDown,
  Heart,
  Crown,
  Sparkles,
} from "lucide-react";
import { useState } from "react";
import { SUPPORTED_COUNTRIES, type CountryInfo } from "@/lib/pricing";
import { openBagDrawer } from "@/components/BagDrawer";
import { openStylistPopup } from "@/components/StylistPopupModal";

export function SiteHeader({ activeCountry }: { activeCountry: CountryInfo }) {
  const router = useRouter();
  const [menuOpen, setMenuOpen] = useState(false);
  const [megaOpen, setMegaOpen] = useState(false);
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
    <header className="sticky top-0 z-40 border-b border-[#DFD4C3] bg-[#FAF7F2]/95 backdrop-blur-md shadow-xs">
      {/* Top Heritage & Geo-IP Announcement Bar */}
      <div className="bg-[#0B2E2F] text-[#F5EFE6] text-[11px] py-2 px-4 border-b border-[#D4AF37]/30">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2">
          <span className="flex items-center gap-1.5 tracking-wide">
            <Sparkles className="w-3 h-3 text-[#D4AF37] hidden sm:inline" />
            {activeCountry.shippingBanner}
          </span>
          <div className="flex items-center gap-3">
            <span className="text-[#D4AF37] hidden md:inline">
              IP: {activeCountry.name} ({activeCountry.currency}) • Shipped via Envia
            </span>
            <Link
              href="/policies#shipping"
              className="underline text-[#F3E5AB] hover:text-white"
            >
              How IP &amp; Shipping Work
            </Link>
          </div>
        </div>
      </div>

      {/* Main Luxury Navigation Row (Centered Brand Crest + Split Nav) */}
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 h-16 sm:h-24 flex items-center justify-between gap-2 sm:gap-4">
        {/* Left: Mobile Toggle + Desktop Left Links */}
        <div className="flex items-center gap-2 sm:gap-6">
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="lg:hidden p-2 -ml-1 text-[#1C1917] rounded-lg hover:bg-[#F3ECE1]"
            aria-label="Toggle Menu"
          >
            {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>

          <nav className="hidden lg:flex items-center gap-6 text-[11px] uppercase tracking-[0.18em] text-[#44403C]">
            {/* Collectives Mega-Menu */}
            <div
              className="relative"
              onMouseEnter={() => setMegaOpen(true)}
              onMouseLeave={() => setMegaOpen(false)}
            >
              <Link
                href="/collectives"
                className="inline-flex items-center gap-1 py-3 font-medium hover:text-[#134E4A] transition"
              >
                Collectives
                <ChevronDown className="w-3.5 h-3.5" />
              </Link>

              {megaOpen && (
                <div className="absolute left-0 top-full w-[520px] bg-[#FAF7F2] border border-[#D6C7B2] rounded-2xl shadow-2xl p-6 z-50 grid grid-cols-12 gap-5">
                  <div className="col-span-6 space-y-2.5">
                    <p className="text-[10px] uppercase tracking-[0.2em] text-[#8C6D46] font-semibold">
                      Peacock Hue Collectives
                    </p>
                    <Link
                      href="/collectives"
                      onClick={() => setMegaOpen(false)}
                      className="block py-1 text-xs font-medium text-[#1C1917] hover:text-[#134E4A]"
                    >
                      All Collectives Sarees
                    </Link>
                    <Link
                      href="/collectives?occasion=Casual+Wear"
                      onClick={() => setMegaOpen(false)}
                      className="block py-1 text-xs text-[#57534E] hover:text-[#134E4A]"
                    >
                      Casual Wear Pure Silk
                    </Link>
                    <Link
                      href="/collectives?occasion=Festive"
                      onClick={() => setMegaOpen(false)}
                      className="block py-1 text-xs text-[#57534E] hover:text-[#134E4A]"
                    >
                      Festive &amp; Bridesmaids
                    </Link>
                    <Link
                      href="/collectives?status=sold"
                      onClick={() => setMegaOpen(false)}
                      className="block py-1 text-xs text-[#8C6D46] hover:underline"
                    >
                      Sold Archive
                    </Link>
                  </div>
                  <div className="col-span-6 rounded-xl overflow-hidden border border-[#E5DDD0] relative aspect-[4/5]">
                    <img
                      src="/images/sarees/teal-resham.jpg"
                      alt="Collectives Showcase"
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-x-0 bottom-0 bg-black/70 p-2.5 text-[10px] text-[#F3E5AB]">
                      Feather-light • Starting ₹14,500
                    </div>
                  </div>
                </div>
              )}
            </div>

            <Link
              href="/exclusives"
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-gradient-to-r from-[#2B0F1A] to-[#134E4A] text-[#F3E5AB] border border-[#D4AF37]/60 hover:opacity-95 transition shadow-xs"
            >
              <Crown className="w-3 h-3 text-[#D4AF37]" />
              Exclusives
            </Link>

            <Link
              href="/customisation"
              className="hover:text-[#134E4A] transition"
            >
              Customise
            </Link>
          </nav>
        </div>

        {/* Center: Luxury Brand Crest */}
        <Link href="/" className="flex flex-col items-center text-center group min-w-0">
          <span className="font-serif text-lg sm:text-3xl tracking-[0.15em] sm:tracking-[0.22em] text-[#1C1917] font-semibold group-hover:text-[#134E4A] transition truncate">
            PEACOCKHUE
          </span>
          <div className="hidden sm:flex items-center gap-2 mt-0.5">
            <span className="h-[1px] w-4 bg-[#B08D57]" />
            <span className="text-[9px] tracking-[0.26em] uppercase text-[#8C6D46]">
              Pure Silk • One Design, One Colour
            </span>
            <span className="h-[1px] w-4 bg-[#B08D57]" />
          </div>
        </Link>

        {/* Right: Desktop Right Links + Bag + IP Tester */}
        <div className="flex items-center gap-4">
          <nav className="hidden lg:flex items-center gap-5 text-[11px] uppercase tracking-[0.16em] text-[#44403C]">
            <div
              className="relative"
              onMouseEnter={() => setAboutOpen(true)}
              onMouseLeave={() => setAboutOpen(false)}
            >
              <Link
                href="/about"
                className="inline-flex items-center gap-1 py-3 hover:text-[#134E4A] transition"
              >
                Atelier
                <ChevronDown className="w-3.5 h-3.5" />
              </Link>
              {aboutOpen && (
                <div className="absolute right-0 top-full w-56 bg-[#FAF7F2] border border-[#D6C7B2] rounded-xl shadow-xl py-2.5 z-50">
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
                    href="/reviews"
                    onClick={() => setAboutOpen(false)}
                    className="block px-4 py-2 text-[11px] hover:bg-[#F3ECE1] hover:text-[#134E4A]"
                  >
                    Patron Reviews
                  </Link>
                  <Link
                    href="/faq"
                    onClick={() => setAboutOpen(false)}
                    className="block px-4 py-2 text-[11px] hover:bg-[#F3ECE1] hover:text-[#134E4A]"
                  >
                    FAQ
                  </Link>
                  <Link
                    href="/b2b"
                    onClick={() => setAboutOpen(false)}
                    className="block px-4 py-2 text-[11px] hover:bg-[#F3ECE1] hover:text-[#134E4A]"
                  >
                    B2B &amp; Stockists
                  </Link>
                  <Link
                    href="/contact"
                    onClick={() => setAboutOpen(false)}
                    className="block px-4 py-2 text-[11px] hover:bg-[#F3ECE1] hover:text-[#134E4A]"
                  >
                    Contact Concierge
                  </Link>
                </div>
              )}
            </div>
          </nav>

          <button
            type="button"
            onClick={() => openBagDrawer("bag")}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-[#D6C7B2] bg-white text-xs text-[#1C1917] hover:border-[#134E4A] transition"
            title="Open Saved Bag & Favourites"
          >
            <Heart className="w-3.5 h-3.5 text-[#134E4A]" />
            <span className="hidden sm:inline">Bag</span>
          </button>

          <div className="flex items-center gap-1.5">
            <Globe className="w-4 h-4 text-[#8C6D46] hidden xl:block" />
            <select
              aria-label="Test Visitor Country IP & Currency"
              title="Test how the site looks from different country IPs"
              disabled={switching}
              value={activeCountry.code}
              onChange={(e) => handleCountryChange(e.target.value)}
              className="bg-[#F3ECE1] border border-[#D6C7B2] text-[11px] rounded-full px-2.5 py-1.5 text-[#1C1917] focus:outline-none focus:border-[#134E4A]"
            >
              {SUPPORTED_COUNTRIES.map((c) => (
                <option key={c.code} value={c.code}>
                  IP: {c.code} ({c.currency})
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Mobile Quick-Access Bar */}
      <div className="lg:hidden border-t border-[#EAE2D6] bg-[#FAF7F2] px-3 py-2 flex items-center gap-2 overflow-x-auto no-scrollbar text-[11px] font-medium">
        <Link
          href="/collectives"
          className="shrink-0 px-3 py-1 rounded-full bg-white border border-[#D6C7B2] text-[#1C1917]"
        >
          Collectives
        </Link>
        <Link
          href="/exclusives"
          className="shrink-0 px-3 py-1 rounded-full bg-[#2B0F1A] text-[#F3E5AB] border border-[#D4AF37]/60"
        >
          Exclusives
        </Link>
        <Link
          href="/customisation"
          className="shrink-0 px-3 py-1 rounded-full bg-white border border-[#D6C7B2] text-[#1C1917]"
        >
          Customise
        </Link>
        <button
          type="button"
          onClick={openStylistPopup}
          className="shrink-0 px-3 py-1 rounded-full bg-[#134E4A] text-white"
        >
          AI Stylist
        </button>
        <Link
          href="/track"
          className="shrink-0 px-3 py-1 rounded-full bg-white border border-[#D6C7B2] text-[#1C1917]"
        >
          Track Order
        </Link>
      </div>

      {/* Mobile Nav */}
      {menuOpen && (
        <div className="lg:hidden border-t border-[#E5DDD0] bg-[#FAF7F2] px-6 py-5 flex flex-col gap-3.5 text-xs uppercase tracking-wider max-h-[75vh] overflow-y-auto">
          <Link href="/collectives" onClick={() => setMenuOpen(false)}>
            Peacock Hue Collectives
          </Link>
          <Link
            href="/exclusives"
            onClick={() => setMenuOpen(false)}
            className="text-[#7C2D12] font-semibold"
          >
            Peacock Hue Exclusives
          </Link>
          <Link href="/customisation" onClick={() => setMenuOpen(false)}>
            Customise Your Saree
          </Link>
          <button
            type="button"
            onClick={() => {
              setMenuOpen(false);
              openStylistPopup();
            }}
            className="text-left text-[#134E4A] font-semibold uppercase tracking-wider"
          >
            30-Sec AI Saree Stylist
          </button>
          <Link href="/track" onClick={() => setMenuOpen(false)}>
            Track Order &amp; Certificate
          </Link>
          <Link href="/account" onClick={() => setMenuOpen(false)}>
            My Account &amp; Saved Measurements
          </Link>
          <Link href="/returns" onClick={() => setMenuOpen(false)}>
            Returns &amp; Claim Portal
          </Link>
          <Link href="/about" onClick={() => setMenuOpen(false)}>
            About Us • How We Work • Why Us
          </Link>
          <Link href="/reviews" onClick={() => setMenuOpen(false)}>
            Patron Reviews
          </Link>
          <Link href="/faq" onClick={() => setMenuOpen(false)}>
            FAQ
          </Link>
          <Link href="/b2b" onClick={() => setMenuOpen(false)}>
            B2B &amp; Stockists
          </Link>
          <Link href="/contact" onClick={() => setMenuOpen(false)}>
            Contact Concierge
          </Link>
        </div>
      )}
    </header>
  );
}
