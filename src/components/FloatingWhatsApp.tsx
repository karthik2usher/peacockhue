"use client";

import { useEffect, useState } from "react";
import { MessageCircle, X, Send, Sparkles } from "lucide-react";
import { openStylistPopup } from "@/components/StylistPopupModal";

export function FloatingWhatsApp() {
  const [open, setOpen] = useState(false);
  const [isOnline, setIsOnline] = useState(true);
  const [message, setMessage] = useState(
    "Hi PeacockHue! I'd like help choosing a pure silk saree."
  );

  useEffect(() => {
    // Check Bengaluru studio hours (10 AM – 7 PM IST)
    const now = new Date();
    const utcMinutes = now.getUTCHours() * 60 + now.getUTCMinutes();
    const istMinutes = (utcMinutes + 330) % 1440;
    const istHour = Math.floor(istMinutes / 60);
    setIsOnline(istHour >= 10 && istHour < 19);
  }, []);

  const whatsappUrl = `https://wa.me/919800000000?text=${encodeURIComponent(
    message
  )}`;

  return (
    <div className="fixed bottom-20 sm:bottom-5 right-3 sm:right-5 z-50 flex flex-col items-end gap-2">
      {open && (
        <div className="mb-1 w-[calc(100vw-1.5rem)] max-w-80 bg-[#FAF7F2] border border-[#D6C7B2] rounded-2xl shadow-2xl overflow-hidden text-xs">
          <div className="bg-[#134E4A] text-white px-4 py-3 flex items-center justify-between">
            <div>
              <p className="font-serif text-sm">PeacockHue Concierge</p>
              <p className="text-[10px] text-[#D4AF37]">
                {isOnline
                  ? "• Bengaluru Stylists Online Now"
                  : "• Replies at 10:00 AM IST"}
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

      {/* Quick 30-Sec AI Stylist Popup Trigger */}
      <button
        onClick={() => openStylistPopup()}
        className="px-4 py-2.5 rounded-full bg-[#2B0F1A] text-[#F3E5AB] border border-[#D4AF37]/70 shadow-xl text-[11px] font-semibold uppercase tracking-wider inline-flex items-center gap-1.5 hover:scale-105 transition"
      >
        <Sparkles className="w-3.5 h-3.5 text-[#D4AF37]" />
        30-Sec AI Stylist
      </button>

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
