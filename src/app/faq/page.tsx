"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";

const FAQS = [
  {
    q: "Are all PeacockHue sarees 100% pure silk?",
    a: "Yes. Every saree is woven from certified pure silk (Mulberry, Katan, Matka, Tussar-Gicha, Crepe, or Organza-Silk) and finished with authentic hand embroidery.",
  },
  {
    q: "What does '1-of-1 Never Repeated' mean?",
    a: "Each saree in our collection is a singular creation. Once a buyer claims it, the SKU automatically marks as Sold Out and moves to our Sold Archive—we never recreate the exact same design.",
  },
  {
    q: "What is the difference between Casual Wear and Party Wear, and Standard vs. Premium?",
    a: "Casual Wear features lightweight, breathable silks with subtle borders for daytime and intimate gatherings. Party Wear features statement handwork for festive and evening events. Our Standard Range starts around ₹15,000–₹25,000, while our Premium Range (₹40,000+) involves 100+ hours of intricate zardosi, kasab, and pearl embroidery.",
  },
  {
    q: "How are these different from traditional Kanjivaram sarees?",
    a: "Traditional bridal Kanjivarams can be heavy and formal for everyday or cocktail occasions. PeacockHue offers pure silk drapes that are half the weight, effortlessly fluid, and tailored for modern Casual and Party Wear.",
  },
  {
    q: "Do you offer fall & pico, tassels, and custom blouse stitching?",
    a: "Yes. You can opt in for hand-finished fall & pico, handcrafted silk tassels (kuchus), and custom blouse stitching directly on the saree page at an additional charge.",
  },
  {
    q: "Which countries do you ship to, and how does pricing work?",
    a: "We ship across India (priced in INR) and internationally to USA, Canada, UK, UAE, EU, and Australia (priced in USD). Domestic India delivery takes 3–5 business days; international express delivery takes 5–8 business days.",
  },
  {
    q: "Are international customs duties included?",
    a: "Destination import duties or local taxes (such as UK/EU VAT or US/Canada/UAE/Australia customs, if applicable) are borne by the buyer upon delivery.",
  },
];

export default function FaqPage() {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
      <div className="text-center mb-10">
        <span className="text-xs uppercase tracking-[0.2em] text-[#8C6D46]">
          Everything You Need to Know
        </span>
        <h1 className="mt-2 font-serif text-4xl text-[#1C1917]">
          Frequently Asked Questions
        </h1>
      </div>

      <div className="space-y-3">
        {FAQS.map((item, idx) => {
          const isOpen = openIdx === idx;
          return (
            <div
              key={idx}
              className="bg-white border border-[#E5DDD0] rounded-xl overflow-hidden"
            >
              <button
                onClick={() => setOpenIdx(isOpen ? null : idx)}
                className="w-full px-6 py-4 text-left flex items-center justify-between gap-4"
              >
                <span className="font-serif text-lg text-[#1C1917]">
                  {item.q}
                </span>
                <ChevronDown
                  className={`w-4 h-4 text-[#8C6D46] shrink-0 transition-transform ${
                    isOpen ? "rotate-180" : ""
                  }`}
                />
              </button>
              {isOpen && (
                <div className="px-6 pb-5 text-xs leading-relaxed text-[#57534E] border-t border-[#F3ECE1] pt-3">
                  {item.a}
                </div>
              )}
            </div>
          );
        })}
      </div>

      <div className="mt-10 rounded-2xl bg-[#F5EFE6] border border-[#D6C7B2] p-6 text-center space-y-3">
        <h2 className="font-serif text-2xl text-[#1C1917]">
          Need Help, Order Support, or Have a Query?
        </h2>
        <p className="text-xs text-[#57534E]">
          Connect directly with our Bengaluru support &amp; styling team on
          WhatsApp for fast answers.
        </p>
        <a
          href="https://wa.me/919800000000?text=Hi%20PeacockHue%20Support%2C%20I%20have%20a%20query%20from%20the%20FAQ%20page."
          target="_blank"
          rel="noreferrer"
          className="inline-block px-6 py-3 rounded-xl bg-[#134E4A] text-white text-xs uppercase tracking-[0.16em] font-semibold hover:bg-[#0F3D3E] transition"
        >
          Chat on WhatsApp for Support
        </a>
      </div>
    </div>
  );
}
