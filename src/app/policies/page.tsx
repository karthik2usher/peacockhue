export default function PoliciesPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-14 space-y-10 text-sm text-[#44403C]">
      <div>
        <span className="text-xs uppercase tracking-[0.2em] text-[#8C6D46]">
          PeacockHue Legal &amp; Logistics
        </span>
        <h1 className="mt-2 font-serif text-4xl text-[#1C1917]">
          Shipping, Customs, Returns &amp; Privacy
        </h1>
      </div>

      <section id="shipping" className="bg-white border border-[#E5DDD0] rounded-2xl p-6 space-y-2">
        <h2 className="font-serif text-2xl text-[#1C1917]">
          Domestic &amp; International Shipping (via Envia)
        </h2>
        <p className="text-xs leading-relaxed">
          All domestic India orders ship complimentary via insured air courier
          (Blue Dart / Delhivery) in 3–5 business days. International orders to
          USA, Canada, UK, UAE, EU, and Australia ship via Express International
          courier in 5–8 business days. Destination customs duties &amp; local
          import taxes, if applicable, are borne by the buyer.
        </p>
      </section>

      <section id="returns" className="bg-white border border-[#E5DDD0] rounded-2xl p-6 space-y-2">
        <h2 className="font-serif text-2xl text-[#1C1917]">
          1-of-1 Return &amp; Exchange Policy
        </h2>
        <p className="text-xs leading-relaxed">
          Because every PeacockHue saree is a singular, hand-embroidered 1-of-1
          creation (and often includes complimentary fall/pico or custom
          blouse tailoring), returns are accepted only in the rare case of
          transit damage or manufacturing defect reported within 48 hours of
          delivery with an unboxing video.
        </p>
      </section>

      <section id="privacy" className="bg-white border border-[#E5DDD0] rounded-2xl p-6 space-y-2">
        <h2 className="font-serif text-2xl text-[#1C1917]">
          Privacy &amp; EU/UK GDPR Compliance
        </h2>
        <p className="text-xs leading-relaxed">
          We collect only essential order, tailoring, and shipping information
          required to fulfil your purchase and provide customer support. EU and
          UK visitors are presented with an explicit GDPR cookie consent notice
          for Geo-IP currency and session locking.
        </p>
      </section>
    </div>
  );
}
