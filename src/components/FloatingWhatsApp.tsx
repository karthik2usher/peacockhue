"use client";

import { useState } from "react";
import { MessageCircle, X, Send } from "lucide-react";

export function FloatingWhatsApp() {
  const [open, setOpen] = useState(false);
  const [message, setMessage] = useState(
    "Hi PeacockHue! I'd like help choosing a 1-of-1 pure silk saree."
  );

  const whatsappUrl = `https://wa.me/919800000000?text=${encodeURIComponent(
    message
  )}`;

  return (
    <div className="fixed bottom-5 right-5 z-50">
      {open && (
        <div className="mb-3 w-80 bg-[#FAF7F2] border border-[#D6C7B2] rounded-2xl shadow-2xl overflow-hidden text-xs">
          <div className="bg-[#134E4A] text-white px-4 py-3 flex items-center justify-between">
            <div>
              <p className="font-serif text-sm">PeacockHue Stylist</p>
              <p className="text-[10px] text-[#D4AF37]">
                Instant Auto-Response • Quick Support
              </p>
            </div>
            <button onClick={() => setOpen(false)} aria-label="Close WhatsApp">
              <X className="w-4 h-4" />
            </button>
          </div>
          <div className="p-4 space-y-3">
            <div className="bg-white border border-[#EAE2D6] rounded-xl p-3 text-[#44403C]">
              Namaste! Welcome to PeacockHue. Ask us about{" "}
              <strong>Collectives</strong>, <strong>Exclusives custom embroidery</strong>,
              or sizing—we reply within minutes.
            </div>
            <textarea
              rows={2}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              className="w-full bg-white border border-[#D6C7B2] rounded-lg p-2.5 text-xs"
            />
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noreferrer"
              className="w-full py-2.5 rounded-xl bg-[#134E4A] text-white font-semibold flex items-center justify-center gap-2 hover:bg-[#0F3D3E] transition"
            >
              <Send className="w-3.5 h-3.5" />
              Chat on WhatsApp
            </a>
          </div>
        </div>
      )}

      <button
        onClick={() => setOpen(!open)}
        aria-label="WhatsApp Concierge"
        className="w-14 h-14 rounded-full bg-[#134E4A] text-white shadow-xl border border-[#D4AF37]/60 flex items-center justify-center hover:scale-105 transition"
      >
        <MessageCircle className="w-6 h-6" />
      </button>
    </div>
  );
}
