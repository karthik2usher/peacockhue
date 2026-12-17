"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import {
  ZoomIn,
  ShieldCheck,
  Sparkles,
  Truck,
  CheckCircle2,
  Lock,
} from "lucide-react";
import type { Saree } from "@/lib/types";
import {
  SUPPORTED_COUNTRIES,
  formatMoney,
  getCountryInfo,
} from "@/lib/pricing";

export function SareeDetailClient({
  saree,
  initialDisplayPrice,
  fallPicoPrice,
  tasselsPrice,
  initialCountryCode,
}: {
  saree: Saree;
  initialDisplayPrice: {
    currency: "INR" | "USD";
    amount: number;
    formatted: string;
    multiplierApplied: number;
  };
  fallPicoPrice: {
    currency: "INR" | "USD";
    amount: number;
    formatted: string;
  };
  tasselsPrice: {
    currency: "INR" | "USD";
    amount: number;
    formatted: string;
  };
  initialCountryCode: string;
}) {
  const router = useRouter();
  const [activeImage, setActiveImage] = useState(
    saree.images[0] || "/images/sarees/teal-resham.jpg"
  );
  const [zoomed, setZoomed] = useState(false);

  // Tailoring options
  const [fallPico, setFallPico] = useState(false);
  const [tassels, setTassels] = useState(false);
  const [blouseStitching, setBlouseStitching] = useState<
    "Unstitched" | "Custom Stitching"
  >("Unstitched");
  const [customNotes, setCustomNotes] = useState("");
  const [giftMessage, setGiftMessage] = useState("");

  const liveAddOnTotal =
    (fallPico ? fallPicoPrice.amount : 0) + (tassels ? tasselsPrice.amount : 0);
  const liveDisplayTotal = initialDisplayPrice.amount + liveAddOnTotal;

  // Checkout Modal State
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [step, setStep] = useState<"address" | "pay" | "success">("address");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const [customerName, setCustomerName] = useState("");
  const [customerEmail, setCustomerEmail] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [line1, setLine1] = useState("");
  const [city, setCity] = useState("");
  const [stateName, setStateName] = useState("");
  const [postalCode, setPostalCode] = useState("");
  const [countryCode, setCountryCode] = useState(initialCountryCode);

  const [orderSummary, setOrderSummary] = useState<{
    orderNumber: string;
    currency: "INR" | "USD";
    sareeAmount: number;
    addOnCost: number;
    shippingCost: number;
    totalAmount: number;
    carrier: string;
    estimatedDays: string;
    razorpayOrderId: string;
    razorpayMode: "live" | "demo";
  } | null>(null);
  const [completedOrderId, setCompletedOrderId] = useState("");

  const countryInfo = getCountryInfo(countryCode);
  const isSold = saree.status === "sold";
  const isReserved = saree.status === "reserved";

  async function handleLockAndQuote(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const sessionId =
        localStorage.getItem("ph_session_id") || `sess_${Date.now()}`;
      localStorage.setItem("ph_session_id", sessionId);

      const res = await fetch("/api/checkout/create-order", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          sareeId: saree.id,
          sessionId,
          shippingAddress: {
            line1,
            city,
            state: stateName,
            postalCode,
            countryCode,
          },
          tailoringOptions: {
            fallPico,
            tassels,
          },
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Could not reserve saree.");
        setLoading(false);
        return;
      }

      setOrderSummary({
        orderNumber: data.orderNumber,
        currency: data.pricing.currency,
        sareeAmount: data.pricing.sareeAmount,
        addOnCost: data.pricing.addOnCost || 0,
        shippingCost: data.pricing.shippingCost,
        totalAmount: data.pricing.totalAmount,
        carrier: data.shippingQuote.carrier,
        estimatedDays: data.shippingQuote.estimatedDays,
        razorpayOrderId: data.razorpay.orderId,
        razorpayMode: data.razorpay.mode,
      });
      setStep("pay");
    } catch {
      setError("Network error while creating checkout order.");
    } finally {
      setLoading(false);
    }
  }

  async function handleConfirmPayment() {
    if (!orderSummary) return;
    setLoading(true);
    setError("");

    try {
      const res = await fetch("/api/checkout/verify", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          sareeId: saree.id,
          orderNumber: orderSummary.orderNumber,
          razorpayOrderId: orderSummary.razorpayOrderId,
          razorpayPaymentId: `pay_demo_${Date.now()}`,
          razorpaySignature: "demo_verified",
          customerName,
          customerEmail,
          customerPhone,
          shippingAddress: {
            line1,
            city,
            state: stateName,
            postalCode,
            countryCode,
          },
          tailoringOptions: {
            fallPico,
            tassels,
            blouseStitching,
            customNotes,
            giftMessage,
          },
          shippingCost: orderSummary.shippingCost,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Payment verification failed.");
        setLoading(false);
        return;
      }

      setCompletedOrderId(data.order.id);
      setStep("success");
      router.refresh();
    } catch {
      setError("Error confirming payment.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
        {/* Left Gallery with Macro Zoom */}
        <div className="lg:col-span-6 space-y-4">
          <div
            onClick={() => setZoomed(!zoomed)}
            className="relative aspect-[4/5] rounded-2xl overflow-hidden bg-[#F3ECE1] border border-[#E5DDD0] cursor-zoom-in"
          >
            <img
              src={activeImage}
              alt={saree.title}
              className={`w-full h-full object-cover transition duration-500 ${
                zoomed ? "scale-150 cursor-zoom-out" : "scale-100"
              }`}
            />
            <div className="absolute bottom-4 right-4 bg-[#1C1917]/80 text-white text-xs px-3 py-1.5 rounded-full flex items-center gap-1.5">
              <ZoomIn className="w-3.5 h-3.5" />
              {zoomed ? "Click to Reset" : "Click for Macro Zoom"}
            </div>
          </div>

          <div className="flex gap-3">
            {saree.images.map((img, i) => (
              <button
                key={i}
                onClick={() => {
                  setActiveImage(img);
                  setZoomed(false);
                }}
                className={`w-20 h-24 rounded-lg overflow-hidden border-2 ${
                  activeImage === img
                    ? "border-[#134E4A]"
                    : "border-transparent opacity-70"
                }`}
              >
                <img src={img} alt="" className="w-full h-full object-cover" />
              </button>
            ))}
          </div>
        </div>

        {/* Right Details */}
        <div className="lg:col-span-6">
          <div className="flex items-center gap-2 text-xs uppercase tracking-[0.18em] text-[#8C6D46]">
            <span>{saree.occasion}</span>
            <span>•</span>
            <span>{saree.tier} Range</span>
            <span>•</span>
            <span>SKU: {saree.sku}</span>
          </div>

          <h1 className="mt-2 font-serif text-3xl sm:text-4xl text-[#1C1917]">
            {saree.title}
          </h1>

          <div className="mt-4 flex items-baseline gap-3">
            <span className="text-3xl font-semibold text-[#1C1917]">
              {initialDisplayPrice.formatted}
            </span>
            <span className="text-xs px-2.5 py-1 rounded-full bg-[#134E4A]/10 text-[#134E4A] font-medium">
              1-of-1 Unique Piece • Never Repeated
            </span>
          </div>

          <p className="mt-5 text-sm leading-relaxed text-[#44403C]">
            {saree.description}
          </p>

          {/* Specifications */}
          <div className="mt-6 border-t border-b border-[#E5DDD0] py-5 grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
            <div>
              <span className="text-[#8C6D46] uppercase tracking-wider block">
                Silk Purity &amp; Colour
              </span>
              <span className="font-medium text-[#1C1917]">
                {saree.silkType} ({saree.color})
              </span>
            </div>
            <div>
              <span className="text-[#8C6D46] uppercase tracking-wider block">
                Embroidery Craft
              </span>
              <span className="font-medium text-[#1C1917]">
                {saree.embroideryCraft}
              </span>
            </div>
            <div>
              <span className="text-[#8C6D46] uppercase tracking-wider block">
                Blouse Details
              </span>
              <span className="font-medium text-[#1C1917]">
                {saree.blouseDetails}
              </span>
            </div>
            <div>
              <span className="text-[#8C6D46] uppercase tracking-wider block">
                Dimensions &amp; Weight
              </span>
              <span className="font-medium text-[#1C1917]">
                {saree.dimensions} • ~{saree.weightGrams}g (Lightweight Drape)
              </span>
            </div>
            <div className="sm:col-span-2">
              <span className="text-[#8C6D46] uppercase tracking-wider block">
                Care Instructions
              </span>
              <span className="font-medium text-[#1C1917]">
                {saree.careInstructions}
              </span>
            </div>
          </div>

          {/* Tailoring / Customisation Options */}
          {!isSold && (
            <div className="mt-6 bg-[#F5EFE6] border border-[#E5DDD0] rounded-xl p-5 space-y-4">
              <h3 className="text-xs uppercase tracking-[0.16em] font-semibold text-[#1C1917]">
                Optional Finishing &amp; Tailoring Add-Ons
              </h3>
              <div className="space-y-2.5">
                <label className="flex items-center justify-between gap-2.5 text-sm text-[#1C1917] cursor-pointer">
                  <span className="flex items-center gap-2.5">
                    <input
                      type="checkbox"
                      checked={fallPico}
                      onChange={(e) => setFallPico(e.target.checked)}
                      className="accent-[#134E4A] w-4 h-4"
                    />
                    Hand-Finished Fall &amp; Pico
                  </span>
                  <span className="text-xs font-semibold text-[#134E4A]">
                    +{fallPicoPrice.formatted}
                  </span>
                </label>

                <label className="flex items-center justify-between gap-2.5 text-sm text-[#1C1917] cursor-pointer">
                  <span className="flex items-center gap-2.5">
                    <input
                      type="checkbox"
                      checked={tassels}
                      onChange={(e) => setTassels(e.target.checked)}
                      className="accent-[#134E4A] w-4 h-4"
                    />
                    Handcrafted Silk Tassels (Kuchus)
                  </span>
                  <span className="text-xs font-semibold text-[#134E4A]">
                    +{tasselsPrice.formatted}
                  </span>
                </label>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                <div>
                  <label className="block text-[#57534E] mb-1">
                    Blouse Preference
                  </label>
                  <select
                    value={blouseStitching}
                    onChange={(e) =>
                      setBlouseStitching(
                        e.target.value as "Unstitched" | "Custom Stitching"
                      )
                    }
                    className="w-full bg-white border border-[#D6C7B2] rounded-lg px-3 py-2"
                  >
                    <option value="Unstitched">Unstitched Blouse Piece</option>
                    <option value="Custom Stitching">
                      Custom Stitching (CRM Follow-up)
                    </option>
                  </select>
                </div>
                <div>
                  <label className="block text-[#57534E] mb-1">
                    Tailoring / Delivery Notes
                  </label>
                  <input
                    type="text"
                    value={customNotes}
                    onChange={(e) => setCustomNotes(e.target.value)}
                    placeholder="e.g., Needed before Jan 15"
                    className="w-full bg-white border border-[#D6C7B2] rounded-lg px-3 py-2"
                  />
                </div>
              </div>
            </div>
          )}

          {/* Action Buttons */}
          <div className="mt-7 flex flex-col sm:flex-row gap-3">
            {isSold ? (
              <div className="w-full py-4 px-6 rounded-xl bg-[#292524] text-[#F3E5AB] text-center text-xs uppercase tracking-[0.2em]">
                Sold &amp; Archived • This 1-of-1 Design Will Not Repeat
              </div>
            ) : isReserved ? (
              <div className="w-full py-4 px-6 rounded-xl bg-amber-100 border border-amber-300 text-amber-900 text-center text-xs font-medium">
                Currently Reserved in Another Buyer&apos;s Checkout (15m Lock)
              </div>
            ) : (
              <button
                onClick={() => setCheckoutOpen(true)}
                className="w-full py-4 px-6 rounded-xl bg-[#134E4A] text-white text-xs uppercase tracking-[0.18em] font-semibold hover:bg-[#0F3D3E] transition"
              >
                Claim This 1-of-1 Saree •{" "}
                {formatMoney(liveDisplayTotal, initialDisplayPrice.currency)}
              </button>
            )}
          </div>

          <div className="mt-5 flex flex-wrap gap-4 text-[11px] text-[#57534E]">
            <span className="flex items-center gap-1.5 text-[#134E4A] font-medium">
              <Sparkles className="w-4 h-4" />
              2–5 Min Express Guest Checkout
            </span>
            <span className="flex items-center gap-1.5">
              <Truck className="w-4 h-4 text-[#134E4A]" />
              {countryInfo.deliveryEstimate}
            </span>
            <span className="flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-[#134E4A]" />
              Prepaid Insured Checkout via Razorpay
            </span>
          </div>
        </div>
      </div>

      {/* Checkout Modal */}
      {checkoutOpen && (
        <div className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-[#FAF7F2] border border-[#D6C7B2] rounded-2xl max-w-lg w-full p-6 sm:p-8 shadow-2xl">
            <div className="flex items-center justify-between border-b border-[#E5DDD0] pb-4">
              <div>
                <span className="text-[10px] uppercase tracking-[0.2em] text-[#8C6D46]">
                  1-of-1 Protected Checkout
                </span>
                <h2 className="font-serif text-2xl text-[#1C1917]">
                  {saree.title}
                </h2>
              </div>
              <button
                onClick={() => setCheckoutOpen(false)}
                className="text-xs text-[#78716C] hover:text-[#1C1917]"
              >
                Close ✕
              </button>
            </div>

            {error && (
              <div className="mt-4 p-3 rounded-lg bg-red-50 border border-red-200 text-xs text-red-700">
                {error}
              </div>
            )}

            {step === "address" && (
              <form onSubmit={handleLockAndQuote} className="mt-5 space-y-3 text-xs">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <input
                    required
                    placeholder="Full Name"
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    className="bg-white border border-[#D6C7B2] rounded-lg px-3 py-2.5"
                  />
                  <input
                    required
                    type="email"
                    placeholder="Email Address"
                    value={customerEmail}
                    onChange={(e) => setCustomerEmail(e.target.value)}
                    className="bg-white border border-[#D6C7B2] rounded-lg px-3 py-2.5"
                  />
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <input
                    required
                    placeholder="Phone / WhatsApp"
                    value={customerPhone}
                    onChange={(e) => setCustomerPhone(e.target.value)}
                    className="bg-white border border-[#D6C7B2] rounded-lg px-3 py-2.5"
                  />
                  <select
                    value={countryCode}
                    onChange={(e) => setCountryCode(e.target.value)}
                    className="bg-white border border-[#D6C7B2] rounded-lg px-3 py-2.5 font-medium"
                  >
                    {SUPPORTED_COUNTRIES.map((c) => (
                      <option key={c.code} value={c.code}>
                        Ship to: {c.name} ({c.currency})
                      </option>
                    ))}
                  </select>
                </div>
                <input
                  required
                  placeholder="Street Address / Apartment"
                  value={line1}
                  onChange={(e) => setLine1(e.target.value)}
                  className="w-full bg-white border border-[#D6C7B2] rounded-lg px-3 py-2.5"
                />
                <div className="grid grid-cols-3 gap-3">
                  <input
                    required
                    placeholder="City"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    className="bg-white border border-[#D6C7B2] rounded-lg px-3 py-2.5"
                  />
                  <input
                    required
                    placeholder="State"
                    value={stateName}
                    onChange={(e) => setStateName(e.target.value)}
                    className="bg-white border border-[#D6C7B2] rounded-lg px-3 py-2.5"
                  />
                  <input
                    required
                    placeholder="PIN / ZIP"
                    value={postalCode}
                    onChange={(e) => setPostalCode(e.target.value)}
                    className="bg-white border border-[#D6C7B2] rounded-lg px-3 py-2.5"
                  />
                </div>
                <input
                  placeholder="Optional Gift Message"
                  value={giftMessage}
                  onChange={(e) => setGiftMessage(e.target.value)}
                  className="w-full bg-white border border-[#D6C7B2] rounded-lg px-3 py-2.5"
                />
                <p className="text-[11px] text-[#78716C]">
                  <Lock className="w-3 h-3 inline mr-1" />
                  Final currency &amp; multiplier are locked to your shipping
                  destination country ({countryInfo.name}).
                </p>
                <button
                  disabled={loading}
                  type="submit"
                  className="w-full py-3.5 rounded-xl bg-[#134E4A] text-white uppercase tracking-[0.16em] font-semibold hover:bg-[#0F3D3E] transition"
                >
                  {loading
                    ? "Locking 1-of-1 Saree & Fetching Envia Rates..."
                    : "Continue to Razorpay Summary"}
                </button>
              </form>
            )}

            {step === "pay" && orderSummary && (
              <div className="mt-5 space-y-4 text-xs">
                <div className="bg-white border border-[#E5DDD0] rounded-xl p-4 space-y-2">
                  <div className="flex justify-between">
                    <span className="text-[#57534E]">Order Number</span>
                    <span className="font-semibold">{orderSummary.orderNumber}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#57534E]">Saree Price ({orderSummary.currency})</span>
                    <span>
                      {formatMoney(orderSummary.sareeAmount, orderSummary.currency)}
                    </span>
                  </div>
                  {orderSummary.addOnCost > 0 && (
                    <div className="flex justify-between">
                      <span className="text-[#57534E]">
                        Finishing Add-Ons (Fall/Pico / Tassels)
                      </span>
                      <span>
                        +{formatMoney(orderSummary.addOnCost, orderSummary.currency)}
                      </span>
                    </div>
                  )}
                  <div className="flex justify-between">
                    <span className="text-[#57534E]">
                      Shipping ({orderSummary.carrier})
                    </span>
                    <span>
                      {orderSummary.shippingCost === 0
                        ? "Complimentary"
                        : formatMoney(orderSummary.shippingCost, orderSummary.currency)}
                    </span>
                  </div>
                  <div className="border-t border-[#E5DDD0] pt-2 flex justify-between text-sm font-semibold">
                    <span>Total Payable</span>
                    <span>
                      {formatMoney(orderSummary.totalAmount, orderSummary.currency)}
                    </span>
                  </div>
                </div>

                <p className="text-[11px] text-[#57534E] bg-[#F5EFE6] p-3 rounded-lg">
                  {countryInfo.customsNote}
                </p>

                <button
                  disabled={loading}
                  onClick={handleConfirmPayment}
                  className="w-full py-3.5 rounded-xl bg-[#134E4A] text-white uppercase tracking-[0.16em] font-semibold hover:bg-[#0F3D3E] transition flex items-center justify-center gap-2"
                >
                  <Sparkles className="w-4 h-4" />
                  {loading
                    ? "Verifying Razorpay Payment & Generating Envia AWB..."
                    : `Complete Razorpay Payment (${
                        orderSummary.razorpayMode === "demo" ? "Demo Mode" : "Live"
                      })`}
                </button>
              </div>
            )}

            {step === "success" && (
              <div className="mt-6 text-center space-y-4">
                <CheckCircle2 className="w-12 h-12 text-[#134E4A] mx-auto" />
                <h3 className="font-serif text-2xl text-[#1C1917]">
                  1-of-1 Saree Claimed!
                </h3>
                <p className="text-xs text-[#57534E]">
                  Your order <strong>{orderSummary?.orderNumber}</strong> is
                  confirmed, this saree is now marked Sold Out, and your Envia
                  AWB + CRM record have been created.
                </p>
                <div className="flex gap-3 justify-center pt-2">
                  <Link
                    href={`/orders/${completedOrderId}/invoice`}
                    className="px-5 py-2.5 rounded-lg bg-[#134E4A] text-white text-xs uppercase tracking-wider font-medium"
                  >
                    View GST / Export Invoice
                  </Link>
                  <button
                    onClick={() => setCheckoutOpen(false)}
                    className="px-5 py-2.5 rounded-lg border border-[#D6C7B2] text-xs"
                  >
                    Close
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
