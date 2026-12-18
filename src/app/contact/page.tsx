"use client";

import { useState } from "react";
import { CheckCircle2, Mail, Phone, MapPin, Sparkles } from "lucide-react";

export default function ContactPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [topic, setTopic] = useState("Custom Blouse / Tailoring");
  const [sku, setSku] = useState("");
  const [message, setMessage] = useState("");
  const [sent, setSent] = useState(false);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSent(true);
  }

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
      <div className="text-center max-w-2xl mx-auto">
        <span className="text-xs uppercase tracking-[0.2em] text-[#8C6D46]">
          Atelier Concierge
        </span>
        <h1 className="mt-2 font-serif text-4xl text-[#1C1917]">
          Connect With PeacockHue Atelier
        </h1>
        <p className="mt-3 text-sm text-[#57534E]">
          Inquire about custom blouse tailoring, international shipping, or any
          1-of-1 pure silk saree in our collection.
        </p>
      </div>

      <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-5 space-y-4 text-xs">
          <div className="bg-white border border-[#E5DDD0] rounded-2xl p-5 flex items-start gap-3">
            <Sparkles className="w-5 h-5 text-[#134E4A] shrink-0 mt-0.5" />
            <div>
              <h3 className="font-serif text-base text-[#1C1917]">
                Bespoke Tailoring Desk
              </h3>
              <p className="text-[#57534E] mt-1">
                Share blouse measurements, fall &amp; pico preferences, or
                occasion delivery timelines directly with our studio.
              </p>
            </div>
          </div>
          <div className="bg-white border border-[#E5DDD0] rounded-2xl p-5 flex items-start gap-3">
            <Phone className="w-5 h-5 text-[#134E4A] shrink-0 mt-0.5" />
            <div>
              <h3 className="font-serif text-base text-[#1C1917]">
                Phone &amp; WhatsApp Help Desk
              </h3>
              <p className="text-[#57534E] mt-1">
                +91 98000 00000 (Mon–Sat, 10:00 AM – 7:00 PM IST)
              </p>
              <a
                href="https://wa.me/919800000000?text=Hi%20PeacockHue%20Support%2C%20I%20have%20a%20query%20and%20need%20help."
                target="_blank"
                rel="noreferrer"
                className="inline-block mt-2.5 px-4 py-2 rounded-lg bg-[#134E4A] text-white text-[11px] font-semibold hover:bg-[#0F3D3E] transition"
              >
                Chat on WhatsApp for Queries &amp; Support →
              </a>
            </div>
          </div>
          <div className="bg-white border border-[#E5DDD0] rounded-2xl p-5 flex items-start gap-3">
            <Mail className="w-5 h-5 text-[#134E4A] shrink-0 mt-0.5" />
            <div>
              <h3 className="font-serif text-base text-[#1C1917]">
                Atelier Concierge Email
              </h3>
              <p className="text-[#57534E] mt-1">concierge@peacockhue.com</p>
            </div>
          </div>
          <div className="bg-white border border-[#E5DDD0] rounded-2xl p-5 flex items-start gap-3">
            <MapPin className="w-5 h-5 text-[#134E4A] shrink-0 mt-0.5" />
            <div>
              <h3 className="font-serif text-base text-[#1C1917]">
                Design Studio
              </h3>
              <p className="text-[#57534E] mt-1">
                Bengaluru, Karnataka, India • Shipping Worldwide
              </p>
            </div>
          </div>
        </div>

        <div className="lg:col-span-7 bg-white border border-[#E5DDD0] rounded-2xl p-6 sm:p-8">
          {sent ? (
            <div className="py-12 text-center space-y-3">
              <CheckCircle2 className="w-12 h-12 text-[#134E4A] mx-auto" />
              <h2 className="font-serif text-2xl text-[#1C1917]">
                Inquiry Received
              </h2>
              <p className="text-xs text-[#57534E]">
                Our atelier team will respond via WhatsApp or Email shortly.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4 text-xs">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <input
                  required
                  placeholder="Your Name *"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="border border-[#D6C7B2] rounded-lg px-3.5 py-2.5 bg-[#FAF7F2]"
                />
                <input
                  required
                  type="email"
                  placeholder="Email Address *"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="border border-[#D6C7B2] rounded-lg px-3.5 py-2.5 bg-[#FAF7F2]"
                />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <input
                  required
                  placeholder="Phone / WhatsApp *"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="border border-[#D6C7B2] rounded-lg px-3.5 py-2.5 bg-[#FAF7F2]"
                />
                <select
                  value={topic}
                  onChange={(e) => setTopic(e.target.value)}
                  className="border border-[#D6C7B2] rounded-lg px-3.5 py-2.5 bg-[#FAF7F2]"
                >
                  <option>Custom Blouse / Tailoring</option>
                  <option>Saree Inquiry (SKU)</option>
                  <option>International Shipping Query</option>
                  <option>General Atelier Inquiry</option>
                </select>
              </div>
              <input
                placeholder="Saree SKU (optional, e.g. PH-PTY-201)"
                value={sku}
                onChange={(e) => setSku(e.target.value)}
                className="w-full border border-[#D6C7B2] rounded-lg px-3.5 py-2.5 bg-[#FAF7F2]"
              />
              <textarea
                required
                rows={4}
                placeholder="Write your message or tailoring notes..."
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                className="w-full border border-[#D6C7B2] rounded-lg px-3.5 py-2.5 bg-[#FAF7F2]"
              />
              <button
                type="submit"
                className="w-full py-3.5 rounded-xl bg-[#134E4A] text-white uppercase tracking-[0.18em] font-semibold hover:bg-[#0F3D3E] transition"
              >
                Send Message
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
