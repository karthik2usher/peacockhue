import { NextResponse } from "next/server";
import { readDb, writeDb } from "@/lib/db";
import { calculateDisplayPrice, getCountryInfo, normalizeCountryCode } from "@/lib/pricing";
import { createRazorpayOrder, getEnviaShippingOptions } from "@/lib/integrations";

export async function POST(req: Request) {
  const body = await req.json();
  const db = await readDb();

  const sareeIdx = db.sarees.findIndex((s) => s.id === body.sareeId);
  if (sareeIdx === -1) {
    return NextResponse.json({ error: "Saree not found." }, { status: 404 });
  }

  const saree = db.sarees[sareeIdx];
  const sessionId = String(body.sessionId || `sess_${Date.now()}`);

  if (saree.status === "sold") {
    return NextResponse.json(
      { error: "This 1-of-1 saree has already been sold." },
      { status: 409 }
    );
  }

  if (
    saree.status === "reserved" &&
    saree.lockedBySession &&
    saree.lockedBySession !== sessionId &&
    saree.lockedUntil &&
    new Date(saree.lockedUntil).getTime() > Date.now()
  ) {
    return NextResponse.json(
      {
        error:
          "This 1-of-1 piece is currently reserved in another buyer's checkout (15-minute lock). Please check back shortly.",
      },
      { status: 409 }
    );
  }

  // Server-side checkout price lock against SHIPPING destination country (uses sale price if active)
  const effectiveInrPrice =
    saree.saleInrPrice && saree.saleInrPrice < saree.baseInrPrice
      ? saree.saleInrPrice
      : saree.baseInrPrice;
  const shippingCountry = normalizeCountryCode(body.shippingAddress?.countryCode);
  const price = calculateDisplayPrice(
    effectiveInrPrice,
    shippingCountry,
    db.settings
  );

  const shippingOptions = await getEnviaShippingOptions({
    countryCode: shippingCountry,
    postalCode: String(body.shippingAddress?.postalCode || ""),
    weightGrams: saree.weightGrams,
  });

  const selectedSpeed =
    body.shippingMethod === "express" ? "express" : "standard";
  const selectedShipping = shippingOptions[selectedSpeed];

  const fallPicoCost =
    saree.allowFallPico && body.tailoringOptions?.fallPico
      ? calculateDisplayPrice(
          db.settings.fallPicoFeeInr ?? 750,
          shippingCountry,
          db.settings
        ).amount
      : 0;
  const tasselsCost =
    saree.allowTassels && body.tailoringOptions?.tassels
      ? calculateDisplayPrice(
          db.settings.tasselsFeeInr ?? 1200,
          shippingCountry,
          db.settings
        ).amount
      : 0;
  const prePleatCost = body.tailoringOptions?.prePleated
    ? calculateDisplayPrice(1500, shippingCountry, db.settings).amount
    : 0;
  const shapewearCost = body.tailoringOptions?.shapewearAddon
    ? calculateDisplayPrice(1100, shippingCountry, db.settings).amount
    : 0;
  const potliCost = body.tailoringOptions?.potliAddon
    ? calculateDisplayPrice(1450, shippingCountry, db.settings).amount
    : 0;
  const addOnCost =
    fallPicoCost + tasselsCost + prePleatCost + shapewearCost + potliCost;

  const countryInfo = getCountryInfo(shippingCountry);
  const ddpDutyCost =
    body.prepayDdp && shippingCountry !== "IN"
      ? Math.ceil((price.amount + addOnCost) * countryInfo.ddpRate)
      : 0;

  const totalAmount =
    price.amount + addOnCost + ddpDutyCost + selectedShipping.cost;
  const orderNumber = `PH-2026-${Math.floor(1000 + Math.random() * 9000)}`;

  const razorpay = await createRazorpayOrder({
    amount: totalAmount,
    currency: price.currency,
    receipt: orderNumber,
  });

  // Apply 15-minute soft lock on this 1-of-1 saree
  const lockExpires = new Date(Date.now() + 15 * 60 * 1000).toISOString();
  db.sarees[sareeIdx] = {
    ...saree,
    status: "reserved",
    lockedUntil: lockExpires,
    lockedBySession: sessionId,
  };
  await writeDb(db);

  return NextResponse.json({
    orderNumber,
    lockedUntil: lockExpires,
    pricing: {
      currency: price.currency,
      sareeAmount: price.amount,
      addOnCost,
      ddpDutyCost,
      shippingCost: selectedShipping.cost,
      totalAmount,
      multiplierApplied: price.multiplierApplied,
      shippingCountry,
    },
    shippingOptions,
    selectedShipping,
    razorpay,
  });
}
