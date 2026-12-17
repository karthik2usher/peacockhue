"use client";

import { useState } from "react";
import { CheckCircle2, Building2 } from "lucide-react";

export default function B2BPage() {
  const [companyName, setCompanyName] = useState("");
  const [contactName, setContactName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [country, setCountry] = useState("United Kingdom");
  const [estimatedVolume, setEstimatedVolume] = useState("10–20 pieces / season");
  const [interest, setInterest] = useState("Party Wear & Premium Silk");
  const [notes, setNotes] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitting(true);
    const res = await fetch("/api/crm", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        companyName,
        contactName,
        email,
        phone,
        country,
        estimatedVolume,
        interest,
        notes,
      }),
    });
    setSubmitting(false);
    if (res.ok) {
      setSubmitted(true);
    }
  }

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
      <div className="text-center max-w-2xl mx-auto">
        <span className="text-xs uppercase tracking-[0.2em] text-[#8C6D46]">
          Global Stockists • Boutiques • Stylists
        </span>
        <h1 className="mt-2 font-serif text-4xl text-[#1C1917]">
          B2B &amp; Capsule Curation Inquiries
        </h1>
        <p className="mt-3 text-sm text-[#57534E] leading-relaxed">
          Partner with PeacockHue for curated 1-of-1 pure silk capsules, trunk
          shows, and bespoke hand-embroidered collections across India, USA,
          Canada, UK, UAE, EU, and Australia.
        </p>
      </div>

      <div className="mt-10 bg-white border border-[#E5DDD0] rounded-2xl p-6 sm:p-10 shadow-sm">
        {submitted ? (
          <div className="text-center py-10 space-y-3">
            <CheckCircle2 className="w-12 h-12 text-[#134E4A] mx-auto" />
            <h2 className="font-serif text-2xl text-[#1C1917]">
              B2B Inquiry Logged in Our CRM
            </h2>
            <p className="text-xs text-[#57534E] max-w-md mx-auto">
              Thank you! Your inquiry has been assigned to our B2B curation team
              and is now live in the PeacockHue CRM pipeline.
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4 text-xs">
            <div className="flex items-center gap-2 text-[#134E4A] font-semibold uppercase tracking-wider pb-2 border-b border-[#F3ECE1]">
              <Building2 className="w-4 h-4" />
              Boutique / Partner Details
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-[#57534E] mb-1">
                  Boutique / Company Name *
                </label>
                <input
                  required
                  value={companyName}
                  onChange={(e) => setCompanyName(e.target.value)}
                  placeholder="e.g., Mayfair Silk Studio"
                  className="w-full border border-[#D6C7B2] rounded-lg px-3.5 py-2.5 bg-[#FAF7F2]"
                />
              </div>
              <div>
                <label className="block text-[#57534E] mb-1">
                  Contact Person *
                </label>
                <input
                  required
                  value={contactName}
                  onChange={(e) => setContactName(e.target.value)}
                  placeholder="Full Name"
                  className="w-full border border-[#D6C7B2] rounded-lg px-3.5 py-2.5 bg-[#FAF7F2]"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-[#57534E] mb-1">Email *</label>
                <input
                  required
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="buying@boutique.com"
                  className="w-full border border-[#D6C7B2] rounded-lg px-3.5 py-2.5 bg-[#FAF7F2]"
                />
              </div>
              <div>
                <label className="block text-[#57534E] mb-1">
                  Phone / WhatsApp
                </label>
                <input
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+44 / +1 / +91..."
                  className="w-full border border-[#D6C7B2] rounded-lg px-3.5 py-2.5 bg-[#FAF7F2]"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className="block text-[#57534E] mb-1">Country</label>
                <select
                  value={country}
                  onChange={(e) => setCountry(e.target.value)}
                  className="w-full border border-[#D6C7B2] rounded-lg px-3.5 py-2.5 bg-[#FAF7F2]"
                >
                  <option>India</option>
                  <option>United States</option>
                  <option>Canada</option>
                  <option>United Kingdom</option>
                  <option>UAE</option>
                  <option>European Union</option>
                  <option>Australia</option>
                </select>
              </div>
              <div>
                <label className="block text-[#57534E] mb-1">
                  Estimated Volume
                </label>
                <input
                  value={estimatedVolume}
                  onChange={(e) => setEstimatedVolume(e.target.value)}
                  className="w-full border border-[#D6C7B2] rounded-lg px-3.5 py-2.5 bg-[#FAF7F2]"
                />
              </div>
              <div>
                <label className="block text-[#57534E] mb-1">
                  Primary Interest
                </label>
                <input
                  value={interest}
                  onChange={(e) => setInterest(e.target.value)}
                  className="w-full border border-[#D6C7B2] rounded-lg px-3.5 py-2.5 bg-[#FAF7F2]"
                />
              </div>
            </div>

            <div>
              <label className="block text-[#57534E] mb-1">
                Curation Notes / Trunk Show Timeline
              </label>
              <textarea
                rows={4}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Tell us about your boutique, target price range, or upcoming showcase..."
                className="w-full border border-[#D6C7B2] rounded-lg px-3.5 py-2.5 bg-[#FAF7F2]"
              />
            </div>

            <button
              disabled={submitting}
              type="submit"
              className="w-full py-3.5 rounded-xl bg-[#134E4A] text-white uppercase tracking-[0.18em] font-semibold hover:bg-[#0F3D3E] transition"
            >
              {submitting ? "Submitting to CRM..." : "Submit B2B Inquiry"}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
