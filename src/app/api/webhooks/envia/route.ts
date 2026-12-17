import { NextResponse } from "next/server";
import { readDb, writeDb } from "@/lib/db";
import { dispatchCustomerNotification } from "@/lib/notifications";

/**
 * Envia Shipping Webhook
 * Receives carrier tracking updates (IN_TRANSIT / DELIVERED) by AWB and updates CRM order status.
 */
export async function POST(req: Request) {
  const body = await req.json();
  const awb = String(body.trackingNumber || body.awb || "").trim();
  const status = String(body.status || "").toUpperCase();

  if (!awb) {
    return NextResponse.json({ error: "AWB / trackingNumber required" }, { status: 400 });
  }

  const db = await readDb();
  const idx = db.orders.findIndex((o) => o.enviaAwb === awb);
  if (idx === -1) {
    return NextResponse.json({ error: "Order with AWB not found" }, { status: 404 });
  }

  if (status === "DELIVERED") {
    db.orders[idx].fulfilmentStatus = "Delivered";
    const notifs = await dispatchCustomerNotification({
      orderNumber: db.orders[idx].orderNumber,
      customerEmail: db.orders[idx].customerEmail,
      customerPhone: db.orders[idx].customerPhone,
      event: "Delivered",
      summary: `Your PeacockHue saree (${awb}) has been delivered.`,
    });
    db.notifications.unshift(...notifs);
  } else if (status === "IN_TRANSIT" || status === "SHIPPED" || status === "OUT_FOR_DELIVERY") {
    db.orders[idx].fulfilmentStatus = "Shipped";
    const notifs = await dispatchCustomerNotification({
      orderNumber: db.orders[idx].orderNumber,
      customerEmail: db.orders[idx].customerEmail,
      customerPhone: db.orders[idx].customerPhone,
      event: "Shipped (Envia AWB)",
      summary: `Your saree is in transit via ${db.orders[idx].enviaCarrier}. Tracking AWB: ${awb}`,
    });
    db.notifications.unshift(...notifs);
  }

  await writeDb(db);
  return NextResponse.json({
    updated: true,
    order: db.orders[idx],
  });
}
