import crypto from "crypto";
import type { CurrencyCode, ShippingAddress } from "./types";

/**
 * Razorpay Order Creation (supports live API when keys exist, or clean Demo Mode).
 */
export async function createRazorpayOrder(params: {
  amount: number;
  currency: CurrencyCode;
  receipt: string;
}) {
  const keyId = process.env.RAZORPAY_KEY_ID;
  const keySecret = process.env.RAZORPAY_KEY_SECRET;

  // Razorpay expects amount in smallest currency unit (paise for INR, cents for USD)
  const amountInSubunits = Math.round(params.amount * 100);

  if (keyId && keySecret) {
    const auth = Buffer.from(`${keyId}:${keySecret}`).toString("base64");
    const res = await fetch("https://api.razorpay.com/v1/orders", {
      method: "POST",
      headers: {
        Authorization: `Basic ${auth}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        amount: amountInSubunits,
        currency: params.currency,
        receipt: params.receipt,
      }),
    });

    if (!res.ok) {
      const errText = await res.text();
      throw new Error(`Razorpay order creation failed: ${errText}`);
    }

    const data = await res.json();
    return {
      mode: "live" as const,
      keyId,
      orderId: data.id as string,
      amount: amountInSubunits,
      currency: params.currency,
    };
  }

  // Demo mode when RAZORPAY_KEY_ID / RAZORPAY_KEY_SECRET are not configured yet
  return {
    mode: "demo" as const,
    keyId: "rzp_test_peacockhue_demo",
    orderId: `order_demo_${Date.now()}`,
    amount: amountInSubunits,
    currency: params.currency,
  };
}

export function verifyRazorpaySignature(params: {
  orderId: string;
  paymentId: string;
  signature: string;
}): boolean {
  const keySecret = process.env.RAZORPAY_KEY_SECRET;
  if (!keySecret) {
    // Allow demo verification when running without live keys
    return params.orderId.startsWith("order_demo_");
  }
  const expected = crypto
    .createHmac("sha256", keySecret)
    .update(`${params.orderId}|${params.paymentId}`)
    .digest("hex");
  return expected === params.signature;
}

/**
 * Envia Demo & Live Multi-Carrier Shipping Calculator
 * Adds a 150g protective packaging buffer (100-200g range) to saree weight
 * and returns only 2 clean options: Standard and Express.
 */
export const PACKAGING_BUFFER_GRAMS = 150;

export async function getEnviaShippingOptions(params: {
  countryCode: string;
  postalCode: string;
  weightGrams: number;
  quantity?: number;
}): Promise<{
  currency: CurrencyCode;
  sareeWeightGrams: number;
  packagingBufferGrams: number;
  packagedWeightGrams: number;
  consolidatedSavingsPct: number;
  standard: { label: string; cost: number; estimatedDays: string };
  express: { label: string; cost: number; estimatedDays: string };
}> {
  const isIndia = params.countryCode === "IN";
  const qty = Math.max(1, params.quantity || 1);
  const sareeWeightGrams = Math.max(350, params.weightGrams || 550) * qty;
  const packagedWeightGrams = sareeWeightGrams + PACKAGING_BUFFER_GRAMS;
  const weightSlabs500g = Math.ceil(packagedWeightGrams / 500);
  const consolidatedSavingsPct = qty > 1 ? 35 : 0;

  if (isIndia) {
    // Base 500g slab + additional per-500g weight slab
    const stdCost = 120 + (weightSlabs500g - 1) * 45;
    const expCost = 260 + (weightSlabs500g - 1) * 80;
    return {
      currency: "INR",
      sareeWeightGrams,
      packagingBufferGrams: PACKAGING_BUFFER_GRAMS,
      packagedWeightGrams,
      consolidatedSavingsPct,
      standard: {
        label: "Standard Delivery (Envia)",
        cost: stdCost,
        estimatedDays: "5–7 Business Days",
      },
      express: {
        label: "Express Air (Envia)",
        cost: expCost,
        estimatedDays: "2–3 Business Days",
      },
    };
  }

  // International zones (USD) scaled by 500g packaged weight slabs
  const zoneBase: Record<string, { std: number; exp: number; stdDays: string; expDays: string }> = {
    AE: { std: 18, exp: 32, stdDays: "5–7 Business Days", expDays: "3–4 Business Days" },
    GB: { std: 26, exp: 44, stdDays: "7–9 Business Days", expDays: "4–6 Business Days" },
    EU: { std: 28, exp: 46, stdDays: "7–10 Business Days", expDays: "4–6 Business Days" },
    US: { std: 28, exp: 48, stdDays: "7–10 Business Days", expDays: "4–6 Business Days" },
    CA: { std: 30, exp: 50, stdDays: "8–10 Business Days", expDays: "5–7 Business Days" },
    AU: { std: 28, exp: 48, stdDays: "7–9 Business Days", expDays: "4–6 Business Days" },
    NZ: { std: 32, exp: 52, stdDays: "8–11 Business Days", expDays: "5–7 Business Days" },
  };

  const z = zoneBase[params.countryCode] || zoneBase.US;
  const extraSlabs = Math.max(0, weightSlabs500g - 1);

  return {
    currency: "USD",
    sareeWeightGrams,
    packagingBufferGrams: PACKAGING_BUFFER_GRAMS,
    packagedWeightGrams,
    consolidatedSavingsPct,
    standard: {
      label: "Standard International (Envia)",
      cost: z.std + extraSlabs * 8,
      estimatedDays: z.stdDays,
    },
    express: {
      label: "Express International (Envia)",
      cost: z.exp + extraSlabs * 14,
      estimatedDays: z.expDays,
    },
  };
}

export async function generateEnviaShipmentLabel(params: {
  orderNumber: string;
  customerName: string;
  customerPhone: string;
  customerEmail: string;
  address: ShippingAddress;
  sareeTitle: string;
  weightGrams: number;
}) {
  const isIndia = params.address.countryCode === "IN";
  const carrier = isIndia
    ? "Blue Dart Air Tracked (via Envia)"
    : "Aramex Priority International (via Envia)";
  const awb = `ENV-${params.address.countryCode}-${Math.floor(
    1000000 + Math.random() * 8999999
  )}`;

  return {
    awb,
    carrier,
    trackingUrl: `https://envia.com/tracking?awb=${awb}`,
    hsnCode: "50072010", // Pure Silk Saree HSN Code
    customsDeclaredContent: `${params.sareeTitle} - Handcrafted Pure Silk Saree`,
  };
}
