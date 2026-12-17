import { Star } from "lucide-react";

const REVIEWS = [
  {
    name: "Ananya Deshmukh",
    location: "Mumbai, India",
    saree: "Emerald Zardosi Heritage Drape",
    rating: 5,
    quote:
      "I wanted pure silk with heirloom zardosi without carrying a heavy Kanjivaram all evening. The drape is feather-light and knowing nobody else owns this exact piece makes it priceless.",
  },
  {
    name: "Meera Nair",
    location: "San Francisco, USA",
    saree: "Noir & Antique Gold Badla Silk",
    rating: 5,
    quote:
      "Ordered from California and received my saree in 6 days with fall & pico and handcrafted tassels finished to perfection. The hand-beaten badla shimmer in person is unreal.",
  },
  {
    name: "Priya Menon",
    location: "London, UK",
    saree: "Ivory Champagne Kasab & Pearl Silk",
    rating: 5,
    quote:
      "Wore the Ivory Kasab silk for my sister's reception in London. Every pearl and kasab stitch looks museum-grade. Seamless USD checkout and insured delivery.",
  },
  {
    name: "Rhea Kapoor",
    location: "Dubai, UAE",
    saree: "Terracotta Lotus Aari Silk",
    rating: 5,
    quote:
      "Finally a pure silk brand that gets modern Casual Wear right. Effortless to drape in five minutes and arrived in Dubai in four days.",
  },
];

export function ReviewsSection() {
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
      <div className="text-center max-w-2xl mx-auto mb-10">
        <span className="text-xs uppercase tracking-[0.2em] text-[#8C6D46]">
          Patron Stories
        </span>
        <h2 className="mt-1 font-serif text-3xl sm:text-4xl text-[#1C1917]">
          Loved Across India &amp; Worldwide
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {REVIEWS.map((r) => (
          <div
            key={r.name}
            className="bg-white border border-[#E5DDD0] rounded-2xl p-6 flex flex-col justify-between space-y-4"
          >
            <div>
              <div className="flex gap-1 text-[#D4AF37]">
                {Array.from({ length: r.rating }).map((_, i) => (
                  <Star key={i} className="w-3.5 h-3.5 fill-current" />
                ))}
              </div>
              <p className="mt-3 text-xs leading-relaxed text-[#44403C]">
                &ldquo;{r.quote}&rdquo;
              </p>
            </div>
            <div className="pt-3 border-t border-[#F3ECE1]">
              <p className="font-serif text-sm font-semibold text-[#1C1917]">
                {r.name}
              </p>
              <p className="text-[11px] text-[#8C6D46]">{r.location}</p>
              <p className="text-[10px] text-[#78716C] mt-0.5">{r.saree}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
