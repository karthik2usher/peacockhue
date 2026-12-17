export default function PoliciesPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-14 space-y-10 text-sm text-[#44403C]">
      <div>
        <span className="text-xs uppercase tracking-[0.2em] text-[#8C6D46]">
          PeacockHue Logistics, Geo-IP &amp; Legal
        </span>
        <h1 className="mt-2 font-serif text-4xl text-[#1C1917]">
          How Global Shipping (Envia), Geo-IP Pricing &amp; Policies Work
        </h1>
      </div>

      <section id="shipping" className="bg-white border border-[#E5DDD0] rounded-2xl p-6 sm:p-8 space-y-4">
        <h2 className="font-serif text-2xl text-[#1C1917]">
          1. How Envia Shipping Works (Domestic &amp; International)
        </h2>
        <p className="text-xs leading-relaxed">
          All PeacockHue orders—both within <strong>India</strong> and
          internationally to <strong>USA, Canada, UK, UAE, EU, Australia, and
          New Zealand</strong>—are shipped exclusively through{" "}
          <strong>Envia (envia.com)</strong>.
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs pt-2">
          <div className="p-4 rounded-xl bg-[#FAF7F2] border border-[#E5DDD0]">
            <p className="font-semibold text-[#134E4A]">Standard Shipping</p>
            <p className="mt-1 text-[#57534E]">
              Automatically selects the most economical insured mid-to-low-cost
              Envia courier service (5–7 days in India • 7–10 days worldwide).
            </p>
          </div>
          <div className="p-4 rounded-xl bg-[#FAF7F2] border border-[#E5DDD0]">
            <p className="font-semibold text-[#134E4A]">Express Shipping</p>
            <p className="mt-1 text-[#57534E]">
              Automatically selects the fastest eligible insured Envia air
              courier (2–3 days in India • 4–6 days worldwide).
            </p>
          </div>
        </div>
        <p className="text-xs leading-relaxed text-[#57534E]">
          Shipping charges are calculated at checkout and paid by the customer.
          Once Razorpay confirms payment, an Envia AWB tracking number is
          generated automatically. Destination customs duties &amp; local import
          taxes, if applicable, are borne by the buyer.
        </p>
      </section>

      <section id="geo-ip" className="bg-white border border-[#E5DDD0] rounded-2xl p-6 sm:p-8 space-y-3">
        <h2 className="font-serif text-2xl text-[#1C1917]">
          2. How Geo-IP Country Detection &amp; Currency Works
        </h2>
        <p className="text-xs leading-relaxed">
          Our platform automatically detects your country from your IP address:
          visitors in <strong>India</strong> see prices in <strong>INR (₹)</strong>,
          while visitors outside India see prices in <strong>USD ($)</strong>{" "}
          calculated using our admin-configured regional multiplier and clean
          rounding.
        </p>
        <p className="text-xs leading-relaxed text-[#134E4A] font-medium">
          Testing Tip: Use the &ldquo;IP: Country (Currency)&rdquo; selector in
          the top-right header anytime to preview how the website, prices, and
          shipping banners look from India, USA, Canada, UK, UAE, EU, Australia,
          or New Zealand!
        </p>
      </section>

      <section id="returns" className="bg-white border border-[#E5DDD0] rounded-2xl p-6 space-y-2">
        <h2 className="font-serif text-2xl text-[#1C1917]">
          3. 1-of-1 Return &amp; Exchange Policy
        </h2>
        <p className="text-xs leading-relaxed">
          Because every PeacockHue saree is a singular, hand-embroidered 1-of-1
          creation (and often includes custom falls &amp; pico, tassels, or
          blouse tailoring), returns are accepted only in the rare case of
          transit damage or manufacturing defect reported within 48 hours of
          delivery with an unboxing video.
        </p>
      </section>

      <section id="privacy" className="bg-white border border-[#E5DDD0] rounded-2xl p-6 space-y-2">
        <h2 className="font-serif text-2xl text-[#1C1917]">
          4. Privacy &amp; EU/UK GDPR Compliance
        </h2>
        <p className="text-xs leading-relaxed">
          We collect only essential order, tailoring, and shipping information
          required to fulfil your purchase. EU and UK visitors are presented
          with an explicit GDPR cookie consent notice for Geo-IP currency and
          1-of-1 checkout reservation.
        </p>
      </section>
    </div>
  );
}
