"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import {
  ZoomIn,
  ShieldCheck,
  Sparkles,
  Truck,
  CheckCircle2,
  Lock,
  PhoneCall,
  Heart,
  ShoppingBag,
  X,
  ChevronLeft,
  ChevronRight,
  Feather,
} from "lucide-react";
import { openBagDrawer } from "@/components/BagDrawer";
import type { Saree } from "@/lib/types";
import {
  SUPPORTED_COUNTRIES,
  formatMoney,
  getCountryInfo,
} from "@/lib/pricing";

export function SareeDetailClient({
  saree,
  baseDisplayPrice,
  saleDisplayPrice,
  fallPicoPrice,
  tasselsPrice,
  initialCountryCode,
}: {
  saree: Saree;
  baseDisplayPrice: {
    currency: "INR" | "USD";
    amount: number;
    formatted: string;
    multiplierApplied: number;
  };
  saleDisplayPrice: {
    currency: "INR" | "USD";
    amount: number;
    formatted: string;
    multiplierApplied: number;
  } | null;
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
  const images =
    saree.images.length > 0
      ? saree.images
      : ["/images/sarees/teal-resham.jpg", "/images/sarees/zardozi-macro.jpg"];
  const [activeIdx, setActiveIdx] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxZoomed, setLightboxZoomed] = useState(false);
  const [isFav, setIsFav] = useState(false);
  const [savedToBag, setSavedToBag] = useState(false);

  // Blouse custom measurements
  const [bust, setBust] = useState("");
  const [waist, setWaist] = useState("");
  const [sleeveLen, setSleeveLen] = useState("");
  const [neckStyle, setNeckStyle] = useState("Boat Neck");

  function toggleFav() {
    const list: string[] = JSON.parse(
      localStorage.getItem("ph_favourites") || "[]"
    );
    const next = list.includes(saree.id)
      ? list.filter((id) => id !== saree.id)
      : [...list, saree.id];
    localStorage.setItem("ph_favourites", JSON.stringify(next));
    setIsFav(next.includes(saree.id));
    openBagDrawer("favourites");
  }

  function handleSaveToBag() {
    const list: string[] = JSON.parse(
      localStorage.getItem("ph_saved_cart") || "[]"
    );
    if (!list.includes(saree.id)) {
      list.push(saree.id);
      localStorage.setItem("ph_saved_cart", JSON.stringify(list));
    }
    setSavedToBag(true);
    openBagDrawer("bag");
  }

  // Per-product add-ons (respects allowFallPico / allowTassels)
  const [fallPico, setFallPico] = useState(false);
  const [tassels, setTassels] = useState(false);
  const [blouseStitching, setBlouseStitching] = useState<
    "Unstitched" | "Custom Stitching"
  >("Unstitched");
  const [customNotes, setCustomNotes] = useState("");
  const [giftMessage, setGiftMessage] = useState("");

  const effectiveDisplay = saleDisplayPrice || baseDisplayPrice;
  const discountPct = saleDisplayPrice
    ? Math.round(
        ((saree.baseInrPrice - Number(saree.saleInrPrice)) /
          saree.baseInrPrice) *
          100
      )
    : 0;

  const allowFallPico = saree.allowFallPico !== false;
  const allowTassels = saree.allowTassels !== false;

  const liveAddOnTotal =
    (allowFallPico && fallPico ? fallPicoPrice.amount : 0) +
    (allowTassels && tassels ? tasselsPrice.amount : 0);
  const liveDisplayTotal = effectiveDisplay.amount + liveAddOnTotal;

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
  const [shippingMethod, setShippingMethod] = useState<"standard" | "express">(
    "standard"
  );
  const [liveShippingQuote, setLiveShippingQuote] = useState<{
    currency: "INR" | "USD";
    packagedWeightGrams: number;
    sareeWeightGrams: number;
    packagingBufferGrams: number;
    standard: { label: string; cost: number; estimatedDays: string };
    express: { label: string; cost: number; estimatedDays: string };
  } | null>(null);

  useEffect(() => {
    let active = true;
    fetch("/api/shipping/quote", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        countryCode,
        weightGrams: saree.weightGrams,
        postalCode,
      }),
    })
      .then((r) => r.json())
      .then((d) => {
        if (active && d?.standard) setLiveShippingQuote(d);
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, [countryCode, saree.weightGrams, postalCode]);

  const [orderSummary, setOrderSummary] = useState<{
    orderNumber: string;
    currency: "INR" | "USD";
    sareeAmount: number;
    addOnCost: number;
    shippingCost: number;
    totalAmount: number;
    shippingLabel: string;
    estimatedDays: string;
    razorpayOrderId: string;
    razorpayMode: "live" | "demo";
  } | null>(null);
  const [completedOrderId, setCompletedOrderId] = useState("");

  const countryInfo = getCountryInfo(countryCode);
  const isSold = saree.status === "sold";
  const isReserved = saree.status === "reserved";
  const isExclusives = saree.brand === "Exclusives";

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
          shippingMethod,
          shippingAddress: {
            line1,
            city,
            state: stateName,
            postalCode,
            countryCode,
          },
          tailoringOptions: {
            fallPico: saree.allowFallPico && fallPico,
            tassels: saree.allowTassels && tassels,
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
        shippingLabel: data.selectedShipping.label,
        estimatedDays: data.selectedShipping.estimatedDays,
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
            fallPico: saree.allowFallPico && fallPico,
            tassels: saree.allowTassels && tassels,
            blouseStitching,
            customNotes:
              blouseStitching === "Custom Stitching"
                ? `${customNotes ? customNotes + " | " : ""}Blouse: Bust ${bust || "-"}, Waist ${waist || "-"}, Sleeve ${sleeveLen || "-"}, Neck ${neckStyle}`
                : customNotes,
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
        {/* Left Gallery with Macro Zoom & 2nd-Image Dimensions Overlay */}
        <div className="lg:col-span-6 space-y-4">
          <div
            onClick={() => setLightboxOpen(true)}
            className={`relative aspect-[4/5] rounded-2xl overflow-hidden bg-[#F3ECE1] border cursor-zoom-in ${
              isExclusives ? "border-[#D4AF37]" : "border-[#E5DDD0]"
            }`}
          >
            <img
              src={images[activeIdx]}
              alt={saree.title}
              className="w-full h-full object-cover transition duration-500 hover:scale-105"
            />

            {/* Overlay Text on Second Product Image (MoM Section 4) */}
            {activeIdx === 1 && (
              <div className="absolute inset-x-4 bottom-16 bg-[#1C1917]/90 backdrop-blur-md text-[#F5EFE6] border border-[#D4AF37]/70 rounded-xl px-5 py-4 shadow-2xl">
                <p className="uppercase tracking-[0.22em] text-[#D4AF37] text-[10px] font-semibold">
                  Exact Saree &amp; Blouse Dimensions
                </p>
                <div className="mt-2 grid grid-cols-3 gap-2 text-xs border-t border-[#D4AF37]/25 pt-2">
                  <div>
                    <span className="text-[#A8A29E] text-[10px] block">Saree Length</span>
                    <span className="font-semibold text-white">{saree.dimensions}</span>
                  </div>
                  <div>
                    <span className="text-[#A8A29E] text-[10px] block">Blouse Piece</span>
                    <span className="font-semibold text-white">{saree.blouseLength}</span>
                  </div>
                  <div>
                    <span className="text-[#A8A29E] text-[10px] block">Net Weight</span>
                    <span className="font-semibold text-white">{saree.weightGrams}g</span>
                  </div>
                </div>
              </div>
            )}

            <div className="absolute bottom-4 right-4 bg-[#1C1917]/80 text-white text-xs px-3 py-1.5 rounded-full flex items-center gap-1.5">
              <ZoomIn className="w-3.5 h-3.5" />
              Click for Full-Screen Lightbox
            </div>
          </div>

          <div className="flex gap-3">
            {images.map((img, i) => (
              <button
                key={i}
                onClick={() => setActiveIdx(i)}
                className={`relative w-20 h-24 rounded-lg overflow-hidden border-2 ${
                  activeIdx === i
                    ? "border-[#134E4A]"
                    : "border-transparent opacity-70"
                }`}
              >
                <img src={img} alt="" className="w-full h-full object-cover" />
                {i === 1 && (
                  <span className="absolute bottom-0 inset-x-0 bg-black/70 text-[9px] text-white text-center py-0.5">
                    Dimensions
                  </span>
                )}
              </button>
            ))}
          </div>
        </div>

        {/* Right Details */}
        <div className="lg:col-span-6">
          <div className="flex flex-wrap items-center gap-2 text-xs uppercase tracking-[0.18em] text-[#8C6D46]">
            <span
              className={
                isExclusives
                  ? "px-2.5 py-0.5 rounded-full bg-[#2B0F1A] text-[#F3E5AB]"
                  : "font-semibold text-[#134E4A]"
              }
            >
              Peacock Hue {saree.brand}
            </span>
            <span>•</span>
            <span>{saree.occasion}</span>
            <span>•</span>
            <span>SKU: {saree.sku}</span>
          </div>

          <h1 className="mt-2 font-serif text-3xl sm:text-4xl text-[#1C1917]">
            {saree.title}
          </h1>

          {/* Price + Sale/Discount directly below */}
          <div className="mt-4">
            <div className="flex items-baseline gap-3">
              <span className="text-3xl font-semibold text-[#1C1917]">
                {effectiveDisplay.formatted}
              </span>
              {saleDisplayPrice && (
                <span className="text-lg line-through text-[#A8A29E]">
                  {baseDisplayPrice.formatted}
                </span>
              )}
              <span className="text-xs px-2.5 py-1 rounded-full bg-[#134E4A]/10 text-[#134E4A] font-medium">
                One Design • One Colour
              </span>
            </div>
            <p className="mt-1.5 text-[11px] text-[#57534E]">
              <strong>Strictly One Design Per Saree &amp; Colour:</strong> Only 1
              piece exists worldwide—never restocked or repeated in this or any
              other colour, with a 15-minute checkout reservation lock.{" "}
              <Link href="/about#guarantee" className="text-[#134E4A] underline">
                Learn more
              </Link>
            </p>
            {saleDisplayPrice && (
              <p className="mt-1 text-xs font-semibold text-[#134E4A]">
                Special Atelier Offer: Save {discountPct}% on this 1-of-1 piece
              </p>
            )}
          </div>

          <p className="mt-5 text-sm leading-relaxed text-[#44403C]">
            {saree.description}
          </p>

          {/* Drape & Wearability Badges for First-Time Buyers */}
          <div className="mt-4 flex flex-wrap gap-2 text-[11px]">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#F5EFE6] border border-[#E5DDD0] text-[#134E4A] font-medium">
              <Feather className="w-3.5 h-3.5" />
              Drape Time: ~4 mins
            </span>
            <span className="px-3 py-1 rounded-full bg-[#F5EFE6] border border-[#E5DDD0] text-[#44403C]">
              Weight: {saree.weightGrams}g (Feather-light vs. Kanjivaram)
            </span>
            <span className="px-3 py-1 rounded-full bg-[#F5EFE6] border border-[#E5DDD0] text-[#44403C]">
              Pre-pleating Friendly
            </span>
          </div>

          {/* Specifications */}
          <div className="mt-6 border-t border-b border-[#E5DDD0] py-5 grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
            <div>
              <span className="text-[#8C6D46] uppercase tracking-wider block">
                Material &amp; Colour
              </span>
              <span className="font-medium text-[#1C1917]">
                {saree.silkType} ({saree.color})
              </span>
            </div>
            <div>
              <span className="text-[#8C6D46] uppercase tracking-wider block">
                Pattern &amp; Border
              </span>
              <span className="font-medium text-[#1C1917]">
                {saree.pattern} • {saree.border}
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
                Blouse ({saree.blouseLength})
              </span>
              <span className="font-medium text-[#1C1917]">
                {saree.blouseType} • {saree.blouseDetails}
              </span>
            </div>
            <div>
              <span className="text-[#8C6D46] uppercase tracking-wider block">
                Dimensions &amp; Weight
              </span>
              <span className="font-medium text-[#1C1917]">
                {saree.dimensions} • {saree.weightGrams}g
              </span>
            </div>
            <div>
              <span className="text-[#8C6D46] uppercase tracking-wider block">
                Care Instructions
              </span>
              <span className="font-medium text-[#1C1917]">
                {saree.careInstructions}
              </span>
            </div>
          </div>

          {/* Per-Product Configurable Add-Ons (MoM Section 6) */}
          {!isSold && (
            <div className="mt-6 bg-[#F5EFE6] border border-[#E5DDD0] rounded-xl p-5 space-y-4">
              <h3 className="text-xs uppercase tracking-[0.16em] font-semibold text-[#1C1917]">
                Optional Finishing &amp; Customisation
              </h3>

              {(allowFallPico || allowTassels) && (
                <div className="space-y-2.5">
                  {allowFallPico && (
                    <label className="flex items-center justify-between gap-2.5 text-sm text-[#1C1917] cursor-pointer">
                      <span className="flex items-center gap-2.5">
                        <input
                          type="checkbox"
                          checked={fallPico}
                          onChange={(e) => setFallPico(e.target.checked)}
                          className="accent-[#134E4A] w-4 h-4"
                        />
                        Hand-Finished Falls &amp; Pico
                      </span>
                      <span className="text-xs font-semibold text-[#134E4A]">
                        +{fallPicoPrice.formatted}
                      </span>
                    </label>
                  )}

                  {allowTassels && (
                    <label className="flex items-center justify-between gap-2.5 text-sm text-[#1C1917] cursor-pointer">
                      <span className="flex items-center gap-2.5">
                        <input
                          type="checkbox"
                          checked={tassels}
                          onChange={(e) => setTassels(e.target.checked)}
                          className="accent-[#134E4A] w-4 h-4"
                        />
                        Handcrafted Silk Tassels
                      </span>
                      <span className="text-xs font-semibold text-[#134E4A]">
                        +{tasselsPrice.formatted}
                      </span>
                    </label>
                  )}
                </div>
              )}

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
                    <option value="Unstitched">Unstitched (80 cm piece)</option>
                    <option value="Custom Stitching">
                      Custom Stitching (CRM Follow-up)
                    </option>
                  </select>
                </div>
                <div>
                  <label className="block text-[#57534E] mb-1">
                    Tailoring / Occasion Notes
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

              {blouseStitching === "Custom Stitching" && (
                <div className="bg-white border border-[#D6C7B2] rounded-lg p-3.5 space-y-2.5 text-xs">
                  <p className="font-semibold text-[#134E4A] uppercase tracking-wider text-[10px]">
                    Custom Blouse Measurements (Inches)
                  </p>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                    <input
                      placeholder="Bust (e.g. 34)"
                      value={bust}
                      onChange={(e) => setBust(e.target.value)}
                      className="border border-[#D6C7B2] rounded px-2.5 py-1.5 bg-[#FAF7F2]"
                    />
                    <input
                      placeholder="Waist (e.g. 28)"
                      value={waist}
                      onChange={(e) => setWaist(e.target.value)}
                      className="border border-[#D6C7B2] rounded px-2.5 py-1.5 bg-[#FAF7F2]"
                    />
                    <input
                      placeholder="Sleeve (e.g. 10)"
                      value={sleeveLen}
                      onChange={(e) => setSleeveLen(e.target.value)}
                      className="border border-[#D6C7B2] rounded px-2.5 py-1.5 bg-[#FAF7F2]"
                    />
                    <select
                      value={neckStyle}
                      onChange={(e) => setNeckStyle(e.target.value)}
                      className="border border-[#D6C7B2] rounded px-2 py-1.5 bg-[#FAF7F2]"
                    >
                      <option>Boat Neck</option>
                      <option>Deep V-Neck</option>
                      <option>Sweetheart</option>
                      <option>Classic Round</option>
                    </select>
                  </div>
                </div>
              )}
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
                Currently Reserved in Another Buyer&apos;s Checkout (15m Hold)
              </div>
            ) : (
              <>
                <button
                  onClick={() => setCheckoutOpen(true)}
                  className="flex-1 py-4 px-6 rounded-xl bg-[#134E4A] text-white text-xs uppercase tracking-[0.18em] font-semibold hover:bg-[#0F3D3E] transition"
                >
                  Claim This 1-of-1 Saree •{" "}
                  {formatMoney(liveDisplayTotal, effectiveDisplay.currency)}
                </button>
                <button
                  type="button"
                  onClick={handleSaveToBag}
                  className="py-4 px-4 rounded-xl border border-[#D6C7B2] bg-white text-[#1C1917] text-xs font-medium flex items-center justify-center gap-1.5 hover:bg-[#F3ECE1]"
                  title="Save to Bag"
                >
                  <ShoppingBag className="w-4 h-4" />
                  {savedToBag ? "Saved" : "Save"}
                </button>
                <button
                  type="button"
                  onClick={toggleFav}
                  className={`py-4 px-4 rounded-xl border text-xs flex items-center justify-center transition ${
                    isFav
                      ? "border-[#134E4A] bg-[#134E4A]/10 text-[#134E4A]"
                      : "border-[#D6C7B2] bg-white text-[#1C1917]"
                  }`}
                  title="Add to Favourites"
                >
                  <Heart className={`w-4 h-4 ${isFav ? "fill-current" : ""}`} />
                </button>
                {isExclusives && (
                  <Link
                    href={`/contact?sku=${saree.sku}&topic=Custom+Exclusives+Consultation`}
                    className="py-4 px-5 rounded-xl bg-[#2B0F1A] text-[#F3E5AB] border border-[#D4AF37]/60 text-xs uppercase tracking-[0.14em] font-semibold flex items-center justify-center gap-2 hover:bg-[#3B1524] transition"
                  >
                    <PhoneCall className="w-4 h-4" />
                    Customise Yours / Book a Call
                  </Link>
                )}
              </>
            )}
          </div>

          <div className="mt-5 flex flex-wrap gap-4 text-[11px] text-[#57534E]">
            <span className="flex items-center gap-1.5 text-[#134E4A] font-medium">
              <Sparkles className="w-4 h-4" />
              2–5 Min Express Guest Checkout
            </span>
            <span className="flex items-center gap-1.5">
              <Truck className="w-4 h-4 text-[#134E4A]" />
              Standard or Express Shipping
            </span>
            <span className="flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-[#134E4A]" />
              Prepaid Checkout via Razorpay
            </span>
          </div>
        </div>
      </div>

      {/* Full-Screen Zoomable Lightbox */}
      {lightboxOpen && (
        <div className="fixed inset-0 z-50 bg-black/90 flex flex-col items-center justify-center p-4">
          <div className="w-full max-w-4xl flex items-center justify-between text-white text-xs mb-3">
            <span>
              {saree.title} — Image {activeIdx + 1} of {images.length}
            </span>
            <div className="flex items-center gap-3">
              <button
                onClick={() => setLightboxZoomed(!lightboxZoomed)}
                className="px-3 py-1.5 rounded-lg bg-white/15 hover:bg-white/25"
              >
                {lightboxZoomed ? "Reset Zoom" : "Zoom 2x"}
              </button>
              <button
                onClick={() => {
                  setLightboxOpen(false);
                  setLightboxZoomed(false);
                }}
                className="p-1.5 rounded-lg bg-white/15 hover:bg-white/25"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          <div className="relative max-h-[82vh] max-w-3xl overflow-auto rounded-xl">
            <img
              src={images[activeIdx]}
              alt={saree.title}
              className={`max-h-[80vh] object-contain transition duration-300 ${
                lightboxZoomed ? "scale-150 cursor-zoom-out" : "scale-100"
              }`}
              onClick={() => setLightboxZoomed(!lightboxZoomed)}
            />
          </div>

          <div className="mt-4 flex items-center gap-4 text-white">
            <button
              onClick={() =>
                setActiveIdx((activeIdx - 1 + images.length) % images.length)
              }
              className="p-2 rounded-full bg-white/15 hover:bg-white/25"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              onClick={() => setActiveIdx((activeIdx + 1) % images.length)}
              className="p-2 rounded-full bg-white/15 hover:bg-white/25"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      )}

      {/* Checkout Modal (MoM Section 7: Only Standard & Express options) */}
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

                {/* Two Shipping Options Only: Standard & Express (Envia Weight + 150g Buffer) */}
                <div className="pt-1 space-y-2">
                  <div className="flex flex-wrap items-center justify-between gap-1">
                    <span className="font-semibold text-[#1C1917] uppercase tracking-wider text-[11px]">
                      Select Shipping Speed (Envia)
                    </span>
                    {liveShippingQuote && (
                      <span className="text-[10px] text-[#8C6D46]">
                        Packaged Weight: {liveShippingQuote.sareeWeightGrams}g +{" "}
                        {liveShippingQuote.packagingBufferGrams}g box ={" "}
                        <strong>{liveShippingQuote.packagedWeightGrams}g</strong>
                      </span>
                    )}
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <button
                      type="button"
                      onClick={() => setShippingMethod("standard")}
                      className={`p-3 rounded-xl border text-left transition ${
                        shippingMethod === "standard"
                          ? "border-[#134E4A] bg-[#134E4A]/5"
                          : "border-[#D6C7B2] bg-white"
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <p className="font-semibold text-[#1C1917]">Standard</p>
                        {liveShippingQuote && (
                          <span className="font-semibold text-[#134E4A]">
                            {formatMoney(
                              liveShippingQuote.standard.cost,
                              liveShippingQuote.currency
                            )}
                          </span>
                        )}
                      </div>
                      <p className="text-[11px] text-[#57534E] mt-0.5">
                        {liveShippingQuote
                          ? liveShippingQuote.standard.estimatedDays
                          : countryCode === "IN"
                          ? "5–7 Business Days"
                          : "7–10 Business Days"}
                      </p>
                    </button>
                    <button
                      type="button"
                      onClick={() => setShippingMethod("express")}
                      className={`p-3 rounded-xl border text-left transition ${
                        shippingMethod === "express"
                          ? "border-[#134E4A] bg-[#134E4A]/5"
                          : "border-[#D6C7B2] bg-white"
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <p className="font-semibold text-[#1C1917]">Express</p>
                        {liveShippingQuote && (
                          <span className="font-semibold text-[#134E4A]">
                            {formatMoney(
                              liveShippingQuote.express.cost,
                              liveShippingQuote.currency
                            )}
                          </span>
                        )}
                      </div>
                      <p className="text-[11px] text-[#57534E] mt-0.5">
                        {liveShippingQuote
                          ? liveShippingQuote.express.estimatedDays
                          : countryCode === "IN"
                          ? "2–3 Business Days"
                          : "4–6 Business Days"}
                      </p>
                    </button>
                  </div>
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
                  destination ({countryInfo.name}).
                </p>
                <button
                  disabled={loading}
                  type="submit"
                  className="w-full py-3.5 rounded-xl bg-[#134E4A] text-white uppercase tracking-[0.16em] font-semibold hover:bg-[#0F3D3E] transition"
                >
                  {loading
                    ? "Locking 1-of-1 Saree & Calculating Shipping..."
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
                        Finishing Add-Ons (Falls/Pico / Tassels)
                      </span>
                      <span>
                        +{formatMoney(orderSummary.addOnCost, orderSummary.currency)}
                      </span>
                    </div>
                  )}
                  <div className="flex justify-between">
                    <span className="text-[#57534E]">
                      Shipping ({orderSummary.shippingLabel} •{" "}
                      {orderSummary.estimatedDays})
                    </span>
                    <span>
                      {formatMoney(orderSummary.shippingCost, orderSummary.currency)}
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
                    ? "Verifying Razorpay Payment & Generating AWB..."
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
                  confirmed, this saree is now marked Sold Out, and your AWB +
                  CRM record have been created.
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
