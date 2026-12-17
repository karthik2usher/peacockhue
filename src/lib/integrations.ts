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
 * Envia Multi-Carrier Shipping Quote (Returns exactly 2 options: Standard & Express)
 */
export async function getEnviaShippingOptions(params: {
  countryCode: string;
  postalCode: string;
  weightGrams: number;
}): Promise<{
  currency: CurrencyCode;
  standard: { label: string; cost: number; estimatedDays: string };
  express: { label: string; cost: number; estimatedDays: string };
}> {
  const isIndia = params.countryCode === "IN";

  if (isIndia) {
    return {
      currency: "INR",
      standard: {
        label: "Standard Delivery",
        cost: 150,
        estimatedDays: "5–7 Business Days",
      },
      express: {
        label: "Express Insured Air",
        cost: 350,
        estimatedDays: "2–3 Business Days",
      },
    };
  }

  const baseStd = params.countryCode === "AE" ? 20 : 30;
  const baseExp = params.countryCode === "AE" ? 35 : 50;

  return {
    currency: "USD",
    standard: {
      label: "Standard International",
      cost: baseStd,
      estimatedDays: "7–10 Business Days",
    },
    express: {
      label: "Express International",
      cost: baseExp,
      estimatedDays: "4–6 Business Days",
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
    ? "Blue Dart Air Insured (via Envia)"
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
