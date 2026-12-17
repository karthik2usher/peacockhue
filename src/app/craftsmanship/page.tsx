import Link from "next/link";

export default function CraftsmanshipPage() {
  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-14 space-y-12">
      <div className="text-center max-w-2xl mx-auto">
        <span className="text-xs uppercase tracking-[0.22em] text-[#8C6D46]">
          The PeacockHue Philosophy
        </span>
        <h1 className="mt-2 font-serif text-4xl sm:text-5xl text-[#1C1917]">
          Pure Silk, Hand-Embroidered. Never Repeated.
        </h1>
        <p className="mt-4 text-sm leading-relaxed text-[#57534E]">
          Modern women don&apos;t need a heavy bridal Kanjivaram for every
          occasion. PeacockHue was born to offer feather-light pure silk sarees
          elevated by bespoke hand embroidery—built for effortless Casual and
          Party Wear.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white border border-[#E5DDD0] rounded-2xl p-6">
          <span className="text-xs font-semibold text-[#134E4A]">01 / SILK PURITY</span>
          <h2 className="mt-2 font-serif text-xl text-[#1C1917]">
            100% Pure Mulberry, Matka &amp; Katan
          </h2>
          <p className="mt-2 text-xs leading-relaxed text-[#57534E]">
            Every yard is sourced from heritage silk clusters for breathable
            drape, natural lustre, and all-day comfort.
          </p>
        </div>
        <div className="bg-white border border-[#E5DDD0] rounded-2xl p-6">
          <span className="text-xs font-semibold text-[#134E4A]">02 / ARTISAN HANDWORK</span>
          <h2 className="mt-2 font-serif text-xl text-[#1C1917]">
            Aari, Kasab, Zardosi &amp; Resham
          </h2>
          <p className="mt-2 text-xs leading-relaxed text-[#57534E]">
            Each motif is hand-embroidered over 40 to 160 artisan hours—giving
            subtle shimmer for daywear and heirloom richness for evening parties.
          </p>
        </div>
        <div className="bg-white border border-[#E5DDD0] rounded-2xl p-6">
          <span className="text-xs font-semibold text-[#134E4A]">03 / 1-OF-1 PROMISE</span>
          <h2 className="mt-2 font-serif text-xl text-[#1C1917]">
            Singular Edition Guarantee
          </h2>
          <p className="mt-2 text-xs leading-relaxed text-[#57534E]">
            Once a saree is claimed on our store, it moves to our Sold Archive.
            You will never walk into a room wearing the same design as someone
            else.
          </p>
        </div>
      </div>

      <div className="text-center">
        <Link
          href="/collectives"
          className="inline-block px-8 py-3.5 rounded-xl bg-[#134E4A] text-white text-xs uppercase tracking-[0.18em] font-semibold"
        >
          Explore Available 1-of-1 Sarees
        </Link>
      </div>
    </div>
  );
}
