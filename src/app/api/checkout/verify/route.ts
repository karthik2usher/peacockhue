import { NextResponse } from "next/server";
import { readDb, writeDb } from "@/lib/db";
import { verifyRazorpaySignature, generateEnviaShipmentLabel } from "@/lib/integrations";
import { dispatchCustomerNotification } from "@/lib/notifications";
import { calculateDisplayPrice, getCountryInfo, normalizeCountryCode } from "@/lib/pricing";
import type { Order, TailoringOptions } from "@/lib/types";

export async function POST(req: Request) {
  const body = await req.json();
  const db = await readDb();

  const {
    sareeId,
    orderNumber,
    razorpayOrderId,
    razorpayPaymentId,
    razorpaySignature,
    customerName,
    customerEmail,
    customerPhone,
    shippingAddress,
    tailoringOptions,
    shippingCost,
  } = body;

  const isValid = verifyRazorpaySignature({
    orderId: String(razorpayOrderId || ""),
    paymentId: String(razorpayPaymentId || ""),
    signature: String(razorpaySignature || ""),
  });

  if (!isValid) {
    return NextResponse.json(
      { error: "Payment signature verification failed." },
      { status: 400 }
    );
  }

  const sareeIdx = db.sarees.findIndex((s) => s.id === sareeId);
  if (sareeIdx === -1) {
    return NextResponse.json({ error: "Saree not found." }, { status: 404 });
  }
  const saree = db.sarees[sareeIdx];

  // Mark 1-of-1 saree as permanently SOLD
  db.sarees[sareeIdx] = {
    ...saree,
    status: "sold",
    lockedUntil: null,
    lockedBySession: null,
  };

  const effectiveInrPrice =
    saree.saleInrPrice && saree.saleInrPrice < saree.baseInrPrice
      ? saree.saleInrPrice
      : saree.baseInrPrice;
  const countryCode = normalizeCountryCode(shippingAddress?.countryCode);
  const countryInfo = getCountryInfo(countryCode);
  const price = calculateDisplayPrice(effectiveInrPrice, countryCode, db.settings);

  const safeTailoring: TailoringOptions = {
    fallPico: Boolean(tailoringOptions?.fallPico),
    tassels: Boolean(tailoringOptions?.tassels),
    tasselStyle: tailoringOptions?.tasselStyle || "Classic Silk Kuchus",
    prePleated: Boolean(tailoringOptions?.prePleated),
    shapewearAddon: Boolean(tailoringOptions?.shapewearAddon),
    potliAddon: Boolean(tailoringOptions?.potliAddon),
    blouseStitching:
      tailoringOptions?.blouseStitching === "Custom Stitching"
        ? "Custom Stitching"
        : "Unstitched",
    blouseSleeve: tailoringOptions?.blouseSleeve || "Elbow Sleeve",
    blouseBack: tailoringOptions?.blouseBack || "Dori Tie-Back",
    isGift: Boolean(tailoringOptions?.isGift),
    priceFreeGiftSlip: Boolean(tailoringOptions?.priceFreeGiftSlip),
    customNotes: String(tailoringOptions?.customNotes || ""),
    giftMessage: String(tailoringOptions?.giftMessage || ""),
  };

  const fallPicoCost = safeTailoring.fallPico
    ? calculateDisplayPrice(
        db.settings.fallPicoFeeInr ?? 750,
        countryCode,
        db.settings
      ).amount
    : 0;
  const tasselsCost = safeTailoring.tassels
    ? calculateDisplayPrice(
        db.settings.tasselsFeeInr ?? 1200,
        countryCode,
        db.settings
      ).amount
    : 0;
  const prePleatCost = safeTailoring.prePleated
    ? calculateDisplayPrice(1500, countryCode, db.settings).amount
    : 0;
  const shapewearCost = safeTailoring.shapewearAddon
    ? calculateDisplayPrice(1100, countryCode, db.settings).amount
    : 0;
  const potliCost = safeTailoring.potliAddon
    ? calculateDisplayPrice(1450, countryCode, db.settings).amount
    : 0;
  const addOnCost =
    fallPicoCost + tasselsCost + prePleatCost + shapewearCost + potliCost;

  const ddpDutyCost =
    body.prepayDdp && countryCode !== "IN"
      ? Math.ceil((price.amount + addOnCost) * countryInfo.ddpRate)
      : 0;

  const ipCountry = normalizeCountryCode(
    req.headers.get("cf-ipcountry") || req.headers.get("x-vercel-ip-country")
  );
  const riskFlag =
    saree.baseInrPrice >= 40000 &&
    req.headers.get("cf-ipcountry") &&
    ipCountry !== countryCode
      ? `High-Value Mismatch: IP (${ipCountry}) ≠ Shipping (${countryCode})`
      : null;

  const finalShippingCost = Number(shippingCost || 0);
  const amountPaid =
    price.amount + addOnCost + ddpDutyCost + finalShippingCost;

  // Upsert CRM Customer & auto-VIP tagging
  const normalizedEmail = String(customerEmail || "").trim().toLowerCase();
  let customer = db.customers.find(
    (c) => c.email.toLowerCase() === normalizedEmail
  );

  if (!customer) {
    customer = {
      id: `cust-${Date.now()}`,
      name: String(customerName),
      email: normalizedEmail,
      phone: String(customerPhone),
      countryCode,
      totalOrders: 1,
      lifetimeSpendInr: saree.baseInrPrice,
      isVip: saree.baseInrPrice >= 40000,
      notes: "Created automatically from online order.",
      lastOrderAt: new Date().toISOString(),
    };
    db.customers.unshift(customer);
  } else {
    customer.totalOrders += 1;
    customer.lifetimeSpendInr += saree.baseInrPrice;
    customer.isVip = customer.lifetimeSpendInr >= 60000 || customer.totalOrders >= 2;
    customer.lastOrderAt = new Date().toISOString();
  }

  const hasTailoring =
    safeTailoring.fallPico ||
    safeTailoring.tassels ||
    safeTailoring.blouseStitching === "Custom Stitching";

  const envia = await generateEnviaShipmentLabel({
    orderNumber: String(orderNumber),
    customerName: String(customerName),
    customerPhone: String(customerPhone),
    customerEmail: normalizedEmail,
    address: {
      line1: String(shippingAddress?.line1 || ""),
      city: String(shippingAddress?.city || ""),
      state: String(shippingAddress?.state || ""),
      postalCode: String(shippingAddress?.postalCode || ""),
      countryCode,
      countryName: countryInfo.name,
    },
    sareeTitle: saree.title,
    weightGrams: saree.weightGrams,
  });

  const newOrder: Order = {
    id: `ord-${Date.now()}`,
    orderNumber: String(orderNumber),
    sareeId: saree.id,
    sareeSku: saree.sku,
    sareeTitle: saree.title,
    sareeImage: saree.images[0] || "/images/sarees/teal-resham.jpg",
    customerId: customer.id,
    customerName: String(customerName),
    customerEmail: normalizedEmail,
    customerPhone: String(customerPhone),
    shippingAddress: {
      line1: String(shippingAddress?.line1 || ""),
      city: String(shippingAddress?.city || ""),
      state: String(shippingAddress?.state || ""),
      postalCode: String(shippingAddress?.postalCode || ""),
      countryCode,
      countryName: countryInfo.name,
    },
    currency: price.currency,
    amountPaid,
    baseInrPrice: saree.baseInrPrice,
    multiplierApplied: price.multiplierApplied,
    addOnCost,
    ddpDutyCost,
    shippingCost: finalShippingCost,
    buyerTaxId: body.buyerTaxId ? String(body.buyerTaxId) : undefined,
    riskFlag,
    tailoringOptions: safeTailoring,
    paymentStatus: "paid",
    razorpayOrderId: String(razorpayOrderId),
    razorpayPaymentId: String(razorpayPaymentId || `pay_demo_${Date.now()}`),
    fulfilmentStatus: hasTailoring ? "Tailoring Pending" : "Payment Confirmed",
    tailoringStatus:
      safeTailoring.blouseStitching === "Custom Stitching"
        ? "Blouse Stitching in Progress"
        : safeTailoring.fallPico
        ? "Fall-Pico Pending"
        : "No Customisation",
    enviaAwb: envia.awb,
    enviaCarrier: envia.carrier,
    enviaTrackingUrl: envia.trackingUrl,
    createdAt: new Date().toISOString(),
  };

  db.orders.unshift(newOrder);

  const notifs = await dispatchCustomerNotification({
    orderNumber: newOrder.orderNumber,
    customerEmail: newOrder.customerEmail,
    customerPhone: newOrder.customerPhone,
    event: "Order Confirmed",
    summary: `1-of-1 Saree ${newOrder.sareeTitle} (${newOrder.sareeSku}) confirmed. Envia AWB: ${envia.awb}.`,
  });
  db.notifications.unshift(...notifs);

  await writeDb(db);

  return NextResponse.json({ order: newOrder }, { status: 201 });
}
