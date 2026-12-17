"use client";

import { useState } from "react";
import { CheckCircle2, ShieldAlert } from "lucide-react";

export default function ReturnsPortalPage() {
  const [orderNumber, setOrderNumber] = useState("");
  const [email, setEmail] = useState("");
  const [reason, setReason] = useState("Transit Damage (Within 48 Hours)");
  const [notes, setNotes] = useState("");
  const [submitted, setSubmitted] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    await fetch("/api/crm", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        companyName: `Return / Claim (${orderNumber})`,
        contactName: orderNumber,
        email,
        country: "Claim Portal",
        estimatedVolume: reason,
        interest: "48-Hour Return / Damage Claim",
        notes,
      }),
    });
    setSubmitted(true);
  }

  return (
    <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-14 space-y-6">
      <div className="text-center">
        <span className="text-xs uppercase tracking-[0.2em] text-[#8C6D46]">
          48-Hour Post-Delivery Care
        </span>
        <h1 className="mt-2 font-serif text-4xl text-[#1C1917]">
          Return &amp; Transit Claim Portal
        </h1>
      </div>

      <div className="bg-white border border-[#E5DDD0] rounded-2xl p-6 sm:p-8 text-xs">
        {submitted ? (
          <div className="py-10 text-center space-y-3">
            <CheckCircle2 className="w-10 h-10 text-[#134E4A] mx-auto" />
            <h2 className="font-serif text-2xl text-[#1C1917]">
              Claim Logged in CRM
            </h2>
            <p className="text-[#57534E]">
              Our quality team will review your unboxing details within 24 hours.
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="flex items-center gap-2 text-[#8C6D46] font-semibold">
              <ShieldAlert className="w-4 h-4" />
              Requires unboxing video/photos within 48 hours of Envia delivery
            </div>
            <input
              required
              placeholder="Order Number (e.g. PH-2026-1001) *"
              value={orderNumber}
              onChange={(e) => setOrderNumber(e.target.value)}
              className="w-full border border-[#D6C7B2] rounded-lg px-3 py-2.5 bg-[#FAF7F2]"
            />
            <input
              required
              type="email"
              placeholder="Order Email *"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full border border-[#D6C7B2] rounded-lg px-3 py-2.5 bg-[#FAF7F2]"
            />
            <select
              value={reason}
              onChange={(e) => setReason(e.target.value)}
              className="w-full border border-[#D6C7B2] rounded-lg px-3 py-2.5 bg-[#FAF7F2]"
            >
              <option>Transit Damage (Within 48 Hours)</option>
              <option>Manufacturing Defect</option>
              <option>Wrong SKU Received</option>
            </select>
            <textarea
              required
              rows={4}
              placeholder="Describe the issue & paste unboxing video link if available..."
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              className="w-full border border-[#D6C7B2] rounded-lg px-3 py-2.5 bg-[#FAF7F2]"
            />
            <button
              type="submit"
              className="w-full py-3.5 rounded-xl bg-[#134E4A] text-white font-semibold uppercase tracking-wider"
            >
              Submit Claim to Support CRM
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
