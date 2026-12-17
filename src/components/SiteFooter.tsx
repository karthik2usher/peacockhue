import Link from "next/link";
import type { CountryInfo } from "@/lib/pricing";

export function SiteFooter({ activeCountry }: { activeCountry: CountryInfo }) {
  return (
    <footer className="bg-[#1C1917] text-[#E7E0D6] border-t border-[#292524] mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 grid grid-cols-1 md:grid-cols-4 gap-10">
        <div>
          <h3 className="font-serif text-xl tracking-[0.14em] text-[#F5EFE6]">
            PEACOCKHUE
          </h3>
          <p className="mt-3 text-xs leading-relaxed text-[#A8A29E]">
            Pure silk, hand-embroidered, 1-of-1 sarees crafted for modern Casual
            and Party Wear. Every design is singular and never repeated.
          </p>
          <p className="mt-4 text-[11px] text-[#D4AF37]">
            Active Region: {activeCountry.name} ({activeCountry.currency})
          </p>
        </div>

        <div>
          <h4 className="text-xs uppercase tracking-[0.18em] text-[#D4AF37] mb-4">
            Collections
          </h4>
          <ul className="space-y-2.5 text-xs text-[#D6D3D1]">
            <li>
              <Link href="/collections?occasion=Casual+Wear" className="hover:text-white">
                Casual Wear Silk
              </Link>
            </li>
            <li>
              <Link href="/collections?occasion=Party+Wear" className="hover:text-white">
                Party Wear Silk
              </Link>
            </li>
            <li>
              <Link href="/collections?tier=Standard" className="hover:text-white">
                Standard Range (₹15k–₹25k)
              </Link>
            </li>
            <li>
              <Link href="/collections?tier=Premium" className="hover:text-white">
                Premium Range (₹40k+)
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="text-xs uppercase tracking-[0.18em] text-[#D4AF37] mb-4">
            Atelier &amp; Global
          </h4>
          <ul className="space-y-2.5 text-xs text-[#D6D3D1]">
            <li>
              <Link href="/customisation" className="hover:text-white">
                Fall, Pico &amp; Tassels
              </Link>
            </li>
            <li>
              <Link href="/about" className="hover:text-white">
                About Us &amp; Why PeacockHue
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
              <Link href="/b2b" className="hover:text-white">
                B2B &amp; Boutique Inquiries
              </Link>
            </li>
            <li>
              <Link href="/contact" className="hover:text-white">
                Contact Atelier
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="text-xs uppercase tracking-[0.18em] text-[#D4AF37] mb-4">
            Policies &amp; Logistics
          </h4>
          <ul className="space-y-2.5 text-xs text-[#D6D3D1]">
            <li>
              <Link href="/policies#shipping" className="hover:text-white">
                Shipping &amp; Customs Policy
              </Link>
            </li>
            <li>
              <Link href="/policies#returns" className="hover:text-white">
                1-of-1 Return Policy
              </Link>
            </li>
            <li>
              <Link href="/policies#privacy" className="hover:text-white">
                Privacy &amp; GDPR Policy
              </Link>
            </li>
            <li className="text-[11px] text-[#A8A29E] pt-2">
              Payments by Razorpay • Logistics via Envia
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-[#292524] py-5 px-4 text-center text-[11px] text-[#78716C] flex flex-wrap items-center justify-center gap-4">
        <span>© {new Date().getFullYear()} PeacockHue Atelier. All 1-of-1 designs reserved.</span>
        <Link href="/admin" className="text-[#57534E] hover:text-[#A8A29E] transition">
          Atelier Portal
        </Link>
      </div>
    </footer>
  );
}
