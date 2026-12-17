"use client";

import { useState } from "react";
import Link from "next/link";
import { PackageCheck, Award, Search } from "lucide-react";
import type { Order } from "@/lib/types";
import { formatMoney } from "@/lib/pricing";

export default function TrackOrderPage() {
  const [orderNumber, setOrderNumber] = useState("");
  const [email, setEmail] = useState("");
  const [order, setOrder] = useState<Order | null>(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleLookup(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError("");
    setOrder(null);

    const res = await fetch("/api/orders");
    const data = await res.json();
    setLoading(false);

    const match = (data.orders || []).find(
      (o: Order) =>
        o.orderNumber.toLowerCase() === orderNumber.trim().toLowerCase() &&
        o.customerEmail.toLowerCase() === email.trim().toLowerCase()
    );

    if (!match) {
      setError("No order found matching that Order Number and Email.");
      return;
    }
    setOrder(match);
  }

  const milestones = [
    "Payment Confirmed",
    "Tailoring Pending",
    "Packed",
    "Shipped",
    "Delivered",
  ];
  const currentIdx = order ? milestones.indexOf(order.fulfilmentStatus) : 0;

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-14 space-y-8">
      <div className="text-center">
        <span className="text-xs uppercase tracking-[0.2em] text-[#8C6D46]">
          Envia Live Fulfilment &amp; Authenticity
        </span>
        <h1 className="mt-2 font-serif text-4xl text-[#1C1917]">
          Track Your PeacockHue Order
        </h1>
      </div>

      <form
        onSubmit={handleLookup}
        className="bg-white border border-[#E5DDD0] rounded-2xl p-6 grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs"
      >
        <input
          required
          placeholder="Order # (e.g. PH-2026-1001)"
          value={orderNumber}
          onChange={(e) => setOrderNumber(e.target.value)}
          className="border border-[#D6C7B2] rounded-lg px-3 py-2.5 bg-[#FAF7F2]"
        />
        <input
          required
          type="email"
          placeholder="Order Email Address"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="border border-[#D6C7B2] rounded-lg px-3 py-2.5 bg-[#FAF7F2]"
        />
        <button
          disabled={loading}
          type="submit"
          className="px-5 py-2.5 rounded-lg bg-[#134E4A] text-white font-semibold uppercase tracking-wider inline-flex items-center justify-center gap-1.5"
        >
          <Search className="w-3.5 h-3.5" />
          {loading ? "Checking..." : "Track Order"}
        </button>
      </form>

      {error && (
        <div className="p-4 rounded-xl bg-red-50 border border-red-200 text-xs text-red-700">
          {error}
        </div>
      )}

      {order && (
        <div className="bg-white border border-[#D6C7B2] rounded-2xl p-6 sm:p-8 space-y-6 text-xs">
          <div className="flex flex-wrap justify-between items-start gap-4 border-b border-[#F3ECE1] pb-4">
            <div>
              <p className="font-serif text-2xl text-[#1C1917]">
                {order.sareeTitle}
              </p>
              <p className="text-[#57534E]">
                {order.orderNumber} • SKU: {order.sareeSku} •{" "}
                {formatMoney(order.amountPaid, order.currency)}
              </p>
            </div>
            <Link
              href={`/orders/${order.id}/invoice`}
              className="px-4 py-2 rounded-lg bg-[#134E4A] text-white font-medium"
            >
              View Export / GST Invoice
            </Link>
          </div>

          {/* Envia Milestone Bar */}
          <div className="grid grid-cols-5 gap-2 text-center">
            {milestones.map((m, i) => (
              <div
                key={m}
                className={`p-2.5 rounded-lg border ${
                  i <= currentIdx
                    ? "bg-[#134E4A] text-white border-[#134E4A]"
                    : "bg-[#FAF7F2] text-[#78716C] border-[#E5DDD0]"
                }`}
              >
                <p className="font-semibold text-[10px]">{m}</p>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
            <div className="p-4 rounded-xl bg-[#FAF7F2] border border-[#E5DDD0] space-y-1">
              <p className="font-semibold text-[#134E4A] flex items-center gap-1.5">
                <PackageCheck className="w-4 h-4" />
                Envia Carrier &amp; AWB
              </p>
              <p>{order.enviaCarrier}</p>
              <p className="font-semibold">AWB: {order.enviaAwb}</p>
            </div>
            <div className="p-4 rounded-xl bg-[#FAF7F2] border border-[#D4AF37]/50 space-y-1">
              <p className="font-semibold text-[#8C6D46] flex items-center gap-1.5">
                <Award className="w-4 h-4" />
                Digital Silk Authenticity Certificate
              </p>
              <p>Verified Single Edition: {order.sareeSku}</p>
              <p className="text-[#57534E]">
                Pure Silk • Hand-Embroidered • Never Repeated
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
