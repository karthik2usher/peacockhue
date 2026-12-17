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
  similarSarees = [],
  baseDisplayPrice,
  saleDisplayPrice,
  fallPicoPrice,
  tasselsPrice,
  initialCountryCode,
}: {
  saree: Saree;
  similarSarees?: Saree[];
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
  const [recentlyViewed, setRecentlyViewed] = useState<
    Array<{ id: string; slug: string; title: string; image: string; color: string }>
  >([]);

  // Blouse custom measurements & style
  const [bust, setBust] = useState("");
  const [waist, setWaist] = useState("");
  const [sleeveLen, setSleeveLen] = useState("");
  const [neckStyle, setNeckStyle] = useState("Boat Neck");
  const [blouseSleeve, setBlouseSleeve] = useState<
    "Cap Sleeve" | "Elbow Sleeve" | "Sleeveless"
  >("Elbow Sleeve");
  const [blouseBack, setBlouseBack] = useState<
    "Dori Tie-Back" | "Keyhole" | "Classic Closed"
  >("Dori Tie-Back");

  useEffect(() => {
    try {
      const raw = localStorage.getItem("ph_recently_viewed") || "[]";
      const parsed = JSON.parse(raw) as Array<{
        id: string;
        slug: string;
        title: string;
        image: string;
        color: string;
      }>;
      setRecentlyViewed(parsed.filter((item) => item.id !== saree.id).slice(0, 4));
      const updated = [
        {
          id: saree.id,
          slug: saree.slug,
          title: saree.title,
          image: images[0],
          color: saree.color,
        },
        ...parsed.filter((item) => item.id !== saree.id),
      ].slice(0, 6);
      localStorage.setItem("ph_recently_viewed", JSON.stringify(updated));
    } catch {
      // ignore storage errors
    }
  }, [saree.id, saree.slug, saree.title, saree.color]);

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
  const [tasselStyle, setTasselStyle] = useState<
    "Classic Silk Kuchus" | "Pearl-Drop Tassels" | "Antique Gold Bead Tassels"
  >("Classic Silk Kuchus");
  const [prePleated, setPrePleated] = useState(false);
  const [shapewearAddon, setShapewearAddon] = useState(false);
  const [potliAddon, setPotliAddon] = useState(false);
  const [blouseStitching, setBlouseStitching] = useState<
    "Unstitched" | "Custom Stitching"
  >("Unstitched");
  const [customNotes, setCustomNotes] = useState("");
  const [giftMessage, setGiftMessage] = useState("");
  const [isGift, setIsGift] = useState(false);
  const [priceFreeGiftSlip, setPriceFreeGiftSlip] = useState(false);
  const [prepayDdp, setPrepayDdp] = useState(false);
  const [buyerTaxId, setBuyerTaxId] = useState("");
  const [notifyContact, setNotifyContact] = useState("");
  const [notifySubmitted, setNotifySubmitted] = useState(false);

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

  const prePleatedAmount =
    effectiveDisplay.currency === "INR" ? 1500 : 25;
  const shapewearAmount =
    effectiveDisplay.currency === "INR" ? 1100 : 18;
  const potliAmount =
    effectiveDisplay.currency === "INR" ? 1450 : 24;

  const liveAddOnTotal =
    (allowFallPico && fallPico ? fallPicoPrice.amount : 0) +
    (allowTassels && tassels ? tasselsPrice.amount : 0) +
    (prePleated ? prePleatedAmount : 0) +
    (shapewearAddon ? shapewearAmount : 0) +
    (potliAddon ? potliAmount : 0);
  const liveDisplayTotal = effectiveDisplay.amount + liveAddOnTotal;

  const turnaroundSummary =
    blouseStitching === "Custom Stitching"
      ? "Ships in ~6 business days (Custom Blouse Tailoring)"
      : fallPico || tassels || prePleated
      ? "Ships in ~2 business days (Artisan Finishing)"
      : "Ready to Dispatch within 24 hrs";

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
    ddpDutyCost: number;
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
            fallPico: allowFallPico && fallPico,
            tassels: allowTassels && tassels,
            prePleated,
            shapewearAddon,
            potliAddon,
          },
          prepayDdp,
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
        ddpDutyCost: data.pricing.ddpDutyCost || 0,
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
            fallPico: allowFallPico && fallPico,
            tassels: allowTassels && tassels,
            tasselStyle: allowTassels && tassels ? tasselStyle : undefined,
            prePleated,
            shapewearAddon,
            potliAddon,
            blouseStitching,
            blouseSleeve:
              blouseStitching === "Custom Stitching" ? blouseSleeve : undefined,
            blouseBack:
              blouseStitching === "Custom Stitching" ? blouseBack : undefined,
            isGift,
            priceFreeGiftSlip: isGift && priceFreeGiftSlip,
            customNotes:
              blouseStitching === "Custom Stitching"
                ? `${customNotes ? customNotes + " | " : ""}Blouse: Bust ${bust || "-"}, Waist ${waist || "-"}, Sleeve ${sleeveLen || "-"}, Neck ${neckStyle}, ${blouseSleeve}, ${blouseBack}`
                : customNotes,
            giftMessage,
          },
          prepayDdp,
          buyerTaxId,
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
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 sm:pt-12 pb-28 lg:pb-12">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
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

            {/* Mobile & Desktop Prev/Next Gallery Controls */}
            {images.length > 1 && (
              <>
                <button
                  type="button"
                  aria-label="Previous image"
                  onClick={(e) => {
                    e.stopPropagation();
                    setActiveIdx((activeIdx - 1 + images.length) % images.length);
                  }}
                  className="absolute left-3 top-1/2 -translate-y-1/2 p-2 rounded-full bg-black/55 text-white hover:bg-black/75 transition"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  aria-label="Next image"
                  onClick={(e) => {
                    e.stopPropagation();
                    setActiveIdx((activeIdx + 1) % images.length);
                  }}
                  className="absolute right-3 top-1/2 -translate-y-1/2 p-2 rounded-full bg-black/55 text-white hover:bg-black/75 transition"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </>
            )}

            {/* Saree Craft Details Overlay on Image 1 / 3+ */}
            {activeIdx !== 1 && (
              <div className="absolute inset-x-3 sm:inset-x-4 bottom-12 sm:bottom-14 bg-[#1C1917]/80 backdrop-blur-sm text-[#FAF7F2] rounded-xl px-4 py-2.5 border border-[#D4AF37]/40">
                <p className="text-[10px] uppercase tracking-[0.2em] text-[#D4AF37] font-semibold">
                  {saree.silkType} • {saree.color}
                </p>
                <p className="text-xs text-white/95 truncate mt-0.5">
                  {saree.embroideryCraft} • {saree.border}
                </p>
              </div>
            )}

            {/* Overlay Text on Second Product Image (MoM Section 4) */}
            {activeIdx === 1 && (
              <div className="absolute inset-x-3 sm:inset-x-4 bottom-12 sm:bottom-16 bg-[#1C1917]/90 backdrop-blur-md text-[#F5EFE6] border border-[#D4AF37]/70 rounded-xl px-4 sm:px-5 py-3 sm:py-4 shadow-2xl">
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

            <div className="absolute bottom-3 right-3 sm:bottom-4 sm:right-4 bg-[#1C1917]/80 text-white text-[11px] sm:text-xs px-3 py-1.5 rounded-full flex items-center gap-1.5">
              <ZoomIn className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Click for Full-Screen Lightbox</span>
              <span className="sm:hidden">Zoom</span>
            </div>
          </div>

          <div className="flex gap-3 overflow-x-auto pb-1 no-scrollbar">
            {images.map((img, i) => (
              <button
                key={i}
                onClick={() => setActiveIdx(i)}
                className={`relative shrink-0 w-20 h-24 rounded-lg overflow-hidden border-2 ${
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

          {/* Similar Sarees & Other Colours Right Next to Open Saree */}
          {similarSarees.length > 0 && (
            <div className="mt-5 p-4 rounded-xl bg-[#FAF7F2] border border-[#D6C7B2]">
              <div className="flex items-center justify-between mb-2.5">
                <p className="text-[11px] uppercase tracking-[0.18em] text-[#8C6D46] font-semibold">
                  Looking for Another Colour or Similar Saree?
                </p>
                <span className="text-[10px] text-[#57534E]">
                  {similarSarees.length} Available
                </span>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                {similarSarees.map((item) => (
                  <Link
                    key={item.id}
                    href={`/sarees/${item.slug}`}
                    className="group rounded-lg bg-white border border-[#E5DDD0] hover:border-[#134E4A] overflow-hidden transition"
                  >
                    <div className="aspect-[4/5] bg-[#F3ECE1] overflow-hidden relative">
                      <img
                        src={item.images[0] || "/images/sarees/teal-resham.jpg"}
                        alt={item.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
                      />
                      <span className="absolute bottom-1 left-1 right-1 bg-black/70 text-white text-[9px] text-center py-0.5 rounded truncate px-1">
                        {item.color}
                      </span>
                    </div>
                    <p className="p-1.5 text-[10px] font-medium text-[#1C1917] truncate">
                      {item.title}
                    </p>
                  </Link>
                ))}
              </div>
            </div>
          )}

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
                    <div className="space-y-2">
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
                      {tassels && (
                        <div className="pl-6 flex flex-wrap gap-2">
                          {(
                            [
                              "Classic Silk Kuchus",
                              "Pearl-Drop Tassels",
                              "Antique Gold Bead Tassels",
                            ] as const
                          ).map((style) => (
                            <button
                              key={style}
                              type="button"
                              onClick={() => setTasselStyle(style)}
                              className={`text-[11px] px-2.5 py-1 rounded-full border transition ${
                                tasselStyle === style
                                  ? "bg-[#134E4A] text-white border-[#134E4A]"
                                  : "bg-white text-[#44403C] border-[#D6C7B2]"
                              }`}
                            >
                              {style}
                            </button>
                          ))}
                        </div>
                      )}
                    </div>
                  )}

                  <label className="flex items-center justify-between gap-2.5 text-sm text-[#1C1917] cursor-pointer">
                    <span className="flex items-center gap-2.5">
                      <input
                        type="checkbox"
                        checked={prePleated}
                        onChange={(e) => setPrePleated(e.target.checked)}
                        className="accent-[#134E4A] w-4 h-4"
                      />
                      Ready-to-Wear Pre-Pleated (1-Min Drape)
                    </span>
                    <span className="text-xs font-semibold text-[#134E4A]">
                      +{formatMoney(prePleatedAmount, effectiveDisplay.currency)}
                    </span>
                  </label>

                  <label className="flex items-center justify-between gap-2.5 text-sm text-[#1C1917] cursor-pointer">
                    <span className="flex items-center gap-2.5">
                      <input
                        type="checkbox"
                        checked={shapewearAddon}
                        onChange={(e) => setShapewearAddon(e.target.checked)}
                        className="accent-[#134E4A] w-4 h-4"
                      />
                      Colour-Matched Saree Shapewear Petticoat
                    </span>
                    <span className="text-xs font-semibold text-[#134E4A]">
                      +{formatMoney(shapewearAmount, effectiveDisplay.currency)}
                    </span>
                  </label>

                  <label className="flex items-center justify-between gap-2.5 text-sm text-[#1C1917] cursor-pointer">
                    <span className="flex items-center gap-2.5">
                      <input
                        type="checkbox"
                        checked={potliAddon}
                        onChange={(e) => setPotliAddon(e.target.checked)}
                        className="accent-[#134E4A] w-4 h-4"
                      />
                      Coordinated Embroidered Silk Potli Bag
                    </span>
                    <span className="text-xs font-semibold text-[#134E4A]">
                      +{formatMoney(potliAmount, effectiveDisplay.currency)}
                    </span>
                  </label>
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
                <div className="bg-white border border-[#D6C7B2] rounded-lg p-3.5 space-y-3 text-xs">
                  <p className="font-semibold text-[#134E4A] uppercase tracking-wider text-[10px]">
                    Custom Blouse Measurements (Inches) &amp; Styling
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
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    <select
                      value={blouseSleeve}
                      onChange={(e) =>
                        setBlouseSleeve(
                          e.target.value as
                            | "Cap Sleeve"
                            | "Elbow Sleeve"
                            | "Sleeveless"
                        )
                      }
                      className="border border-[#D6C7B2] rounded px-2.5 py-1.5 bg-[#FAF7F2]"
                    >
                      <option value="Elbow Sleeve">Sleeve: Elbow Sleeve</option>
                      <option value="Cap Sleeve">Sleeve: Cap Sleeve</option>
                      <option value="Sleeveless">Sleeve: Sleeveless</option>
                    </select>
                    <select
                      value={blouseBack}
                      onChange={(e) =>
                        setBlouseBack(
                          e.target.value as
                            | "Dori Tie-Back"
                            | "Keyhole"
                            | "Classic Closed"
                        )
                      }
                      className="border border-[#D6C7B2] rounded px-2.5 py-1.5 bg-[#FAF7F2]"
                    >
                      <option value="Dori Tie-Back">Back: Dori Tie-Back</option>
                      <option value="Keyhole">Back: Keyhole</option>
                      <option value="Classic Closed">Back: Classic Closed</option>
                    </select>
                  </div>
                </div>
              )}

              <p className="text-[11px] font-medium text-[#134E4A] bg-white/80 border border-[#D6C7B2] rounded-lg px-3 py-2">
                Estimated Dispatch: <strong>{turnaroundSummary}</strong>
              </p>
            </div>
          )}

          {/* Action Buttons */}
          <div className="mt-7 flex flex-col sm:flex-row gap-3">
            {isSold ? (
              <div className="w-full space-y-3">
                <div className="w-full py-4 px-6 rounded-xl bg-[#292524] text-[#F3E5AB] text-center text-xs uppercase tracking-[0.2em]">
                  Sold &amp; Archived • This Single-Edition Design Will Not Repeat
                </div>
                <div className="bg-[#F5EFE6] border border-[#E5DDD0] rounded-xl p-4 space-y-2">
                  <p className="text-xs font-semibold text-[#1C1917]">
                    Notify Me When Similar {saree.color} {saree.silkType} Drops
                  </p>
                  {notifySubmitted ? (
                    <p className="text-xs text-[#134E4A] font-medium">
                      Saved! Our stylists will notify you as soon as a similar{" "}
                      {saree.color} piece arrives.
                    </p>
                  ) : (
                    <form
                      onSubmit={(e) => {
                        e.preventDefault();
                        if (!notifyContact.trim()) return;
                        fetch("/api/crm", {
                          method: "POST",
                          headers: { "Content-Type": "application/json" },
                          body: JSON.stringify({
                            name: "Waitlist Subscriber",
                            email: notifyContact.includes("@")
                              ? notifyContact
                              : "waitlist@peacockhue.in",
                            phone: notifyContact,
                            source: "Sold Archive Notify",
                            notes: `Notify when similar to ${saree.sku} (${saree.color} ${saree.silkType}) drops.`,
                          }),
                        }).catch(() => {});
                        setNotifySubmitted(true);
                      }}
                      className="flex gap-2"
                    >
                      <input
                        required
                        value={notifyContact}
                        onChange={(e) => setNotifyContact(e.target.value)}
                        placeholder="Email or WhatsApp number"
                        className="flex-1 text-xs bg-white border border-[#D6C7B2] rounded-lg px-3 py-2"
                      />
                      <button
                        type="submit"
                        className="px-4 py-2 rounded-lg bg-[#134E4A] text-white text-xs font-medium"
                      >
                        Notify Me
                      </button>
                    </form>
                  )}
                </div>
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
                <div className="grid grid-cols-2 sm:flex gap-2.5">
                  <button
                    type="button"
                    onClick={handleSaveToBag}
                    className="py-3.5 sm:py-4 px-4 rounded-xl border border-[#D6C7B2] bg-white text-[#1C1917] text-xs font-medium flex items-center justify-center gap-1.5 hover:bg-[#F3ECE1]"
                    title="Save to Bag"
                  >
                    <ShoppingBag className="w-4 h-4" />
                    {savedToBag ? "Saved" : "Save"}
                  </button>
                  <button
                    type="button"
                    onClick={toggleFav}
                    className={`py-3.5 sm:py-4 px-4 rounded-xl border text-xs flex items-center justify-center gap-1.5 transition ${
                      isFav
                        ? "border-[#134E4A] bg-[#134E4A]/10 text-[#134E4A]"
                        : "border-[#D6C7B2] bg-white text-[#1C1917]"
                    }`}
                    title="Add to Favourites"
                  >
                    <Heart className={`w-4 h-4 ${isFav ? "fill-current" : ""}`} />
                    <span className="sm:hidden">{isFav ? "Saved" : "Wishlist"}</span>
                  </button>
                </div>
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

          <div className="relative max-h-[75vh] sm:max-h-[82vh] max-w-3xl w-full flex justify-center overflow-auto rounded-xl">
            <img
              src={images[activeIdx]}
              alt={saree.title}
              className={`max-h-[74vh] sm:max-h-[80vh] object-contain transition duration-300 ${
                lightboxZoomed ? "scale-150 cursor-zoom-out" : "scale-100"
              }`}
              onClick={() => setLightboxZoomed(!lightboxZoomed)}
            />

            {/* Dimensions Overlay inside Lightbox on 2nd Image */}
            {activeIdx === 1 ? (
              <div className="absolute inset-x-3 sm:inset-x-6 bottom-3 sm:bottom-5 bg-[#1C1917]/90 backdrop-blur-md text-[#F5EFE6] border border-[#D4AF37]/75 rounded-xl px-4 sm:px-5 py-3 shadow-2xl">
                <p className="uppercase tracking-[0.2em] text-[#D4AF37] text-[10px] font-semibold">
                  Exact Saree &amp; Blouse Dimensions
                </p>
                <div className="mt-1.5 grid grid-cols-3 gap-2 text-xs border-t border-[#D4AF37]/25 pt-1.5">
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
            ) : (
              <div className="absolute inset-x-3 sm:inset-x-6 bottom-3 sm:bottom-5 bg-[#1C1917]/80 backdrop-blur-sm text-[#FAF7F2] border border-[#D4AF37]/40 rounded-xl px-4 py-2.5">
                <p className="text-[10px] uppercase tracking-[0.2em] text-[#D4AF37] font-semibold">
                  {saree.silkType} • {saree.color}
                </p>
                <p className="text-xs text-white/95 truncate mt-0.5">
                  {saree.embroideryCraft} • {saree.border}
                </p>
              </div>
            )}
          </div>

          <div className="mt-3 sm:mt-4 flex items-center gap-3 text-white">
            <button
              onClick={() =>
                setActiveIdx((activeIdx - 1 + images.length) % images.length)
              }
              className="p-2 rounded-full bg-white/15 hover:bg-white/25"
              aria-label="Previous lightbox image"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <div className="flex items-center gap-1.5">
              {images.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setActiveIdx(i)}
                  className={`px-2.5 py-1 rounded-full text-[10px] font-medium transition ${
                    activeIdx === i
                      ? "bg-[#D4AF37] text-[#1C1917]"
                      : "bg-white/15 text-white hover:bg-white/25"
                  }`}
                >
                  {i === 1 ? "2 • Dimensions" : i + 1}
                </button>
              ))}
            </div>
            <button
              onClick={() => setActiveIdx((activeIdx + 1) % images.length)}
              className="p-2 rounded-full bg-white/15 hover:bg-white/25"
              aria-label="Next lightbox image"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      )}

      {/* Checkout Modal (MoM Section 7: Only Standard & Express options) */}
      {checkoutOpen && (
        <div className="fixed inset-0 z-50 bg-black/60 flex items-start sm:items-center justify-center p-2 sm:p-4 overflow-y-auto">
          <div className="bg-[#FAF7F2] border border-[#D6C7B2] rounded-2xl max-w-lg w-full p-5 sm:p-8 shadow-2xl max-h-[94vh] overflow-y-auto my-2 sm:my-0">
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

                {/* DDP Prepay Duty Option (Outside India) */}
                {countryCode !== "IN" && (
                  <label className="flex items-start gap-2.5 p-3 rounded-xl bg-[#F5EFE6] border border-[#D6C7B2] cursor-pointer">
                    <input
                      type="checkbox"
                      checked={prepayDdp}
                      onChange={(e) => setPrepayDdp(e.target.checked)}
                      className="accent-[#134E4A] mt-0.5"
                    />
                    <span className="text-[11px] text-[#1C1917]">
                      <strong>Prepay Import Duties (DDP)</strong> — Estimated{" "}
                      {Math.round((countryInfo.ddpRate || 0.12) * 100)}% customs
                      duty for {countryInfo.name} so your parcel clears without
                      doorstep delays.
                    </span>
                  </label>
                )}

                {/* Gift Packing & Calligraphy Card Preview */}
                <div className="p-3 rounded-xl bg-white border border-[#D6C7B2] space-y-2">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <label className="flex items-center gap-2 text-[11px] font-medium text-[#1C1917] cursor-pointer">
                      <input
                        type="checkbox"
                        checked={isGift}
                        onChange={(e) => setIsGift(e.target.checked)}
                        className="accent-[#134E4A]"
                      />
                      Send in Monogrammed Keepsake Gift Box
                    </label>
                    {isGift && (
                      <label className="flex items-center gap-1.5 text-[11px] text-[#57534E] cursor-pointer">
                        <input
                          type="checkbox"
                          checked={priceFreeGiftSlip}
                          onChange={(e) => setPriceFreeGiftSlip(e.target.checked)}
                          className="accent-[#134E4A]"
                        />
                        Price-free packing slip
                      </label>
                    )}
                  </div>
                  <input
                    placeholder="Optional Calligraphy Gift Message"
                    value={giftMessage}
                    onChange={(e) => setGiftMessage(e.target.value)}
                    className="w-full bg-[#FAF7F2] border border-[#D6C7B2] rounded-lg px-3 py-2"
                  />
                  {giftMessage && (
                    <div className="p-2.5 rounded-lg bg-[#F5EFE6] border border-[#D4AF37]/40 text-center italic font-serif text-xs text-[#2B0F1A]">
                      &ldquo;{giftMessage}&rdquo;
                    </div>
                  )}
                </div>

                <input
                  placeholder="Optional Business Tax ID (GSTIN / VAT / EIN)"
                  value={buyerTaxId}
                  onChange={(e) => setBuyerTaxId(e.target.value)}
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
                    ? "Locking Single-Edition Saree & Calculating Shipping..."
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
                        Tailoring &amp; Finishing Add-Ons
                      </span>
                      <span>
                        +{formatMoney(orderSummary.addOnCost, orderSummary.currency)}
                      </span>
                    </div>
                  )}
                  {orderSummary.ddpDutyCost > 0 && (
                    <div className="flex justify-between">
                      <span className="text-[#57534E]">
                        Prepaid Import Duties (DDP)
                      </span>
                      <span>
                        +{formatMoney(orderSummary.ddpDutyCost, orderSummary.currency)}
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
                  Single-Edition Saree Claimed!
                </h3>
                <p className="text-xs text-[#57534E]">
                  Your order <strong>{orderSummary?.orderNumber}</strong> is
                  confirmed, this saree is now marked Sold Out, and your AWB +
                  CRM record have been created.
                </p>
                <div className="flex flex-wrap gap-3 justify-center pt-2">
                  <Link
                    href={`/orders/${completedOrderId}/invoice`}
                    className="px-5 py-2.5 rounded-lg bg-[#134E4A] text-white text-xs uppercase tracking-wider font-medium"
                  >
                    View GST / Export Invoice
                  </Link>
                  <Link
                    href={`/track?order=${orderSummary?.orderNumber || ""}`}
                    className="px-5 py-2.5 rounded-lg border border-[#134E4A] text-[#134E4A] text-xs uppercase tracking-wider font-medium"
                  >
                    Track &amp; Certificate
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

      {/* Similar Available Pieces */}
      {similarSarees.length > 0 && (
        <section className="mt-16 pt-12 border-t border-[#E5DDD0]">
          <div className="flex items-end justify-between mb-6">
            <div>
              <p className="text-[11px] uppercase tracking-[0.22em] text-[#8C6D46]">
                Curated Recommendations
              </p>
              <h2 className="font-serif text-2xl text-[#1C1917] mt-1">
                {isSold ? "Similar Available Pieces" : "You May Also Admire"}
              </h2>
            </div>
            <Link
              href={saree.brand === "Exclusives" ? "/exclusives" : "/collectives"}
              className="text-xs uppercase tracking-wider text-[#134E4A] font-medium hover:underline"
            >
              View All {saree.brand} →
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {similarSarees.map((item) => (
              <Link
                key={item.id}
                href={`/sarees/${item.slug}`}
                className="group rounded-2xl overflow-hidden bg-white border border-[#E5DDD0] hover:border-[#8C6D46] transition"
              >
                <div className="aspect-[4/5] bg-[#F3ECE1] overflow-hidden">
                  <img
                    src={item.images[0] || "/images/sarees/teal-resham.jpg"}
                    alt={item.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                  />
                </div>
                <div className="p-4">
                  <p className="text-[10px] uppercase tracking-widest text-[#8C6D46]">
                    {item.color} • {item.silkType}
                  </p>
                  <p className="font-serif text-base text-[#1C1917] mt-1 truncate">
                    {item.title}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* Recently Viewed Rail */}
      {recentlyViewed.length > 0 && (
        <section className="mt-12 pt-8 border-t border-[#E5DDD0]">
          <p className="text-[11px] uppercase tracking-[0.22em] text-[#8C6D46] mb-4">
            Recently Viewed
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {recentlyViewed.map((rv) => (
              <Link
                key={rv.id}
                href={`/sarees/${rv.slug}`}
                className="flex items-center gap-3 p-2.5 rounded-xl bg-white border border-[#E5DDD0] hover:border-[#134E4A] transition"
              >
                <img
                  src={rv.image}
                  alt={rv.title}
                  className="w-14 h-16 object-cover rounded-lg flex-shrink-0"
                />
                <div className="min-w-0">
                  <p className="text-[10px] uppercase tracking-wider text-[#8C6D46]">
                    {rv.color}
                  </p>
                  <p className="text-xs font-medium text-[#1C1917] truncate">
                    {rv.title}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* Sticky Mobile Quick-Claim Bar */}
      {!isSold && !isReserved && (
        <div className="fixed bottom-0 inset-x-0 z-30 lg:hidden bg-[#FAF7F2]/95 backdrop-blur-md border-t border-[#D6C7B2] px-4 py-3 flex items-center justify-between gap-3 shadow-lg">
          <div className="min-w-0">
            <p className="text-[10px] uppercase tracking-wider text-[#8C6D46] truncate">
              {saree.color} • {saree.silkType}
            </p>
            <p className="text-sm font-semibold text-[#1C1917]">
              {formatMoney(liveDisplayTotal, effectiveDisplay.currency)}
            </p>
          </div>
          <button
            type="button"
            onClick={() => setCheckoutOpen(true)}
            className="shrink-0 px-5 py-2.5 rounded-xl bg-[#134E4A] text-white text-xs uppercase tracking-[0.14em] font-semibold"
          >
            Claim Saree
          </button>
        </div>
      )}
    </div>
  );
}
