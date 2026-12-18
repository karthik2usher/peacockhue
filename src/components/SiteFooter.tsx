"use client";

import { useState } from "react";
import Link from "next/link";
import { ShieldCheck, Sparkles, Globe2, CheckCircle2 } from "lucide-react";
import type { CountryInfo } from "@/lib/pricing";

export function SiteFooter({ activeCountry }: { activeCountry: CountryInfo }) {
  const [email, setEmail] = useState("");
  const [joined, setJoined] = useState(false);

  function handleSubscribe(e: React.FormEvent) {
    e.preventDefault();
    if (email.trim()) {
      setJoined(true);
      setEmail("");
    }
  }

  return (
    <footer className="bg-[#12080C] text-[#E7E0D6] border-t border-[#D4AF37]/40 mt-20">
      {/* Visual Atelier Strip (4-Photo Couture Ribbon) */}
      <div className="border-b border-[#2D1821] bg-[#180B11] py-8 px-4">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          <div className="lg:col-span-5 text-center lg:text-left">
            <span className="text-[10px] uppercase tracking-[0.26em] text-[#D4AF37]">
              PeacockHue Couture House
            </span>
            <h3 className="mt-1 font-serif text-2xl text-white">
              Woven in India • Draped Across 8 Countries
            </h3>
            <p className="mt-1 text-xs text-[#A8A29E]">
              Strictly one design per saree and per colour—100% pure silk,
              hand-embroidered once, and shipped via Envia.
            </p>
          </div>
          <div className="lg:col-span-7 grid grid-cols-4 gap-3">
            {[
              "/images/sarees/teal-resham.jpg",
              "/images/sarees/crimson-zardosi.jpg",
              "/images/sarees/ivory-kasab.jpg",
              "/images/sarees/zardozi-macro.jpg",
            ].map((img, i) => (
              <div
                key={i}
                className="aspect-[4/3] rounded-xl overflow-hidden border border-[#D4AF37]/40"
              >
                <img
                  src={img}
                  alt="PeacockHue Craft"
                  className="w-full h-full object-cover object-top"
                />
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Top Luxury Atelier Newsletter & Private Drop Access */}
      <div className="border-b border-[#2D1821] bg-gradient-to-r from-[#1D0B12] via-[#12080C] to-[#0B2E2F]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 flex flex-col lg:flex-row items-center justify-between gap-6">
          <div className="text-center lg:text-left">
            <span className="text-[11px] uppercase tracking-[0.24em] text-[#D4AF37]">
              Private Atelier List
            </span>
            <h3 className="mt-1 font-serif text-2xl sm:text-3xl text-white">
              Early Access to New Single-Edition Silk Drops
            </h3>
            <p className="mt-1 text-xs text-[#D6D3D1]">
              Receive private lookbooks before our 75-piece Collectives &amp;
              Exclusives capsules go public.
            </p>
          </div>

          {joined ? (
            <div className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#134E4A] text-white text-xs">
              <CheckCircle2 className="w-4 h-4 text-[#D4AF37]" />
              You&apos;re on the Private Atelier List!
            </div>
          ) : (
            <form
              onSubmit={handleSubscribe}
              className="flex w-full max-w-md gap-2 text-xs"
            >
              <input
                required
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email for private previews..."
                className="flex-1 bg-white/10 border border-[#D4AF37]/40 rounded-xl px-4 py-3 text-white placeholder:text-[#A8A29E] focus:outline-none focus:border-[#D4AF37]"
              />
              <button
                type="submit"
                className="px-6 py-3 rounded-xl bg-[#D4AF37] text-[#1C1917] font-semibold uppercase tracking-wider hover:bg-[#E5C158] transition"
              >
                Join
              </button>
            </form>
          )}
        </div>
      </div>

      {/* Main 5-Column Editorial Footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-10">
        <div className="lg:col-span-1 space-y-3">
          <h3 className="font-serif text-2xl tracking-[0.18em] text-[#F5EFE6]">
            PEACOCKHUE
          </h3>
          <p className="text-[10px] uppercase tracking-[0.24em] text-[#D4AF37]">
            Pure Silk • One Design, One Colour
          </p>
          <p className="text-xs leading-relaxed text-[#A8A29E]">
            Hand-embroidered pure silk sarees across{" "}
            <strong className="text-[#E7E0D6]">Collectives</strong> and{" "}
            <strong className="text-[#E7E0D6]">Exclusives</strong>.
            Standardised at 6.3m × 44&quot; with an 80 cm blouse piece—never
            repeated.
          </p>
          <p className="text-[11px] text-[#F3E5AB] pt-1">
            Active IP Region: {activeCountry.name} ({activeCountry.currency})
          </p>
        </div>

        <div>
          <h4 className="text-[11px] uppercase tracking-[0.2em] text-[#D4AF37] mb-4 font-semibold">
            Collectives
          </h4>
          <ul className="space-y-2.5 text-xs text-[#D6D3D1]">
            <li>
              <Link href="/collectives" className="hover:text-white">
                All Collectives Sarees
              </Link>
            </li>
            <li>
              <Link
                href="/collectives?occasion=Casual+Wear"
                className="hover:text-white"
              >
                Casual Wear Silk
              </Link>
            </li>
            <li>
              <Link
                href="/collectives?occasion=Festive"
                className="hover:text-white"
              >
                Festive &amp; Bridesmaids
              </Link>
            </li>
            <li>
              <Link
                href="/collectives?status=sold"
                className="hover:text-white"
              >
                Sold Archive
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="text-[11px] uppercase tracking-[0.2em] text-[#D4AF37] mb-4 font-semibold">
            Exclusives &amp; Bespoke
          </h4>
          <ul className="space-y-2.5 text-xs text-[#D6D3D1]">
            <li>
              <Link href="/exclusives" className="hover:text-white">
                Exclusives Couture Vault
              </Link>
            </li>
            <li>
              <Link href="/customisation" className="hover:text-white">
                Customise Colour &amp; Embroidery
              </Link>
            </li>
            <li>
              <Link href="/craftsmanship" className="hover:text-white">
                140+ Hr Karigar Craft
              </Link>
            </li>
            <li>
              <Link href="/b2b" className="hover:text-white">
                B2B &amp; Boutique Stockists
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="text-[11px] uppercase tracking-[0.2em] text-[#D4AF37] mb-4 font-semibold">
            Atelier &amp; Care
          </h4>
          <ul className="space-y-2.5 text-xs text-[#D6D3D1]">
            <li>
              <Link href="/about#about-us" className="hover:text-white">
                About Us &amp; Why Us
              </Link>
            </li>
            <li>
              <Link href="/about#how-we-work" className="hover:text-white">
                How We Work
              </Link>
            </li>
            <li>
              <Link href="/reviews" className="hover:text-white">
                Patron Reviews
              </Link>
            </li>
            <li>
              <Link href="/faq" className="hover:text-white">
                FAQ
              </Link>
            </li>
            <li>
              <Link href="/policies#shipping" className="hover:text-white">
                Envia Shipping &amp; Geo-IP
              </Link>
            </li>
            <li>
              <Link href="/track" className="hover:text-white">
                Track Your Order (Envia)
              </Link>
            </li>
            <li>
              <Link href="/returns" className="hover:text-white">
                48-Hr Return &amp; Claim Portal
              </Link>
            </li>
            <li>
              <Link href="/policies#returns" className="hover:text-white">
                Return &amp; GDPR Policy
              </Link>
            </li>
          </ul>
        </div>

        <div className="space-y-3 text-xs">
          <h4 className="text-[11px] uppercase tracking-[0.2em] text-[#D4AF37] mb-4 font-semibold">
            Concierge &amp; Global
          </h4>
          <p className="text-[#D6D3D1]">Bengaluru Design Studio, India</p>
          <p className="text-[#D6D3D1]">+91 98000 00000 (WhatsApp)</p>
          <p className="text-[#D6D3D1]">concierge@peacockhue.com</p>
          <p className="text-[11px] text-[#A8A29E] pt-2 leading-relaxed">
            Shipping via Envia to India, USA, Canada, UK, UAE, EU, Australia
            &amp; New Zealand.
          </p>
          <div className="flex flex-wrap gap-2 pt-2">
            <a
              href="https://wa.me/919800000000?text=Hi%20PeacockHue%20Support%2C%20I%20have%20a%20query%20and%20need%20help."
              target="_blank"
              rel="noreferrer"
              className="inline-block px-4 py-2 rounded-lg bg-[#134E4A] text-white text-[11px] uppercase tracking-wider font-medium hover:bg-[#0F3D3E]"
            >
              WhatsApp Help &amp; Support
            </a>
            <Link
              href="/contact"
              className="inline-block px-4 py-2 rounded-lg border border-[#D4AF37]/50 text-[#F3E5AB] text-[11px] uppercase tracking-wider hover:bg-[#D4AF37]/10"
            >
              Contact Concierge
            </Link>
          </div>
        </div>
      </div>

      {/* Trust & Payment Strip */}
      <div className="border-t border-[#2D1821] bg-[#0B0508] py-4 px-4">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-4 text-[11px] text-[#A8A29E]">
          <div className="flex flex-wrap items-center gap-5">
            <span className="inline-flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-[#D4AF37]" />
              100% Pure Silk Certified
            </span>
            <span className="inline-flex items-center gap-1.5">
              <ShieldCheck className="w-3.5 h-3.5 text-[#D4AF37]" />
              Razorpay Protected (INR &amp; USD)
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Globe2 className="w-3.5 h-3.5 text-[#D4AF37]" />
              Envia Worldwide Tracked Delivery
            </span>
          </div>
          <div className="flex items-center gap-4">
            <span>
              © {new Date().getFullYear()} PeacockHue. Strictly one design per
              saree &amp; colour.
            </span>
            <Link
              href="/admin"
              className="text-[#78716C] hover:text-[#D4AF37] transition"
            >
              Atelier Portal
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
