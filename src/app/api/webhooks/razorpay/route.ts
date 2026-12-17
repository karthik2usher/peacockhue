import crypto from "crypto";
import { NextResponse } from "next/server";
import { readDb, writeDb } from "@/lib/db";

/**
 * Razorpay Server-to-Server Webhook
 * Handles payment.captured and payment.failed events reliably even if user closes browser.
 */
export async function POST(req: Request) {
  const rawBody = await req.text();
  const signature = req.headers.get("x-razorpay-signature") || "";
  const webhookSecret = process.env.RAZORPAY_WEBHOOK_SECRET;

  if (webhookSecret) {
    const expected = crypto
      .createHmac("sha256", webhookSecret)
      .update(rawBody)
      .digest("hex");
    if (expected !== signature) {
      return NextResponse.json({ error: "Invalid webhook signature" }, { status: 401 });
    }
  }

  const event = JSON.parse(rawBody);
  const eventType = String(event?.event || "");
  const rzpOrderId = event?.payload?.payment?.entity?.order_id;
  const rzpPaymentId = event?.payload?.payment?.entity?.id;

  const db = await readDb();

  if (rzpOrderId) {
    const orderIdx = db.orders.findIndex((o) => o.razorpayOrderId === rzpOrderId);
    if (orderIdx !== -1) {
      if (eventType === "payment.captured") {
        db.orders[orderIdx].paymentStatus = "paid";
        if (rzpPaymentId) db.orders[orderIdx].razorpayPaymentId = rzpPaymentId;
        const sareeIdx = db.sarees.findIndex(
          (s) => s.id === db.orders[orderIdx].sareeId
        );
        if (sareeIdx !== -1) {
          db.sarees[sareeIdx].status = "sold";
          db.sarees[sareeIdx].lockedUntil = null;
          db.sarees[sareeIdx].lockedBySession = null;
        }
      } else if (eventType === "payment.failed") {
        db.orders[orderIdx].paymentStatus = "failed";
        const sareeIdx = db.sarees.findIndex(
          (s) => s.id === db.orders[orderIdx].sareeId
        );
        if (sareeIdx !== -1 && db.sarees[sareeIdx].status === "reserved") {
          db.sarees[sareeIdx].status = "available";
          db.sarees[sareeIdx].lockedUntil = null;
          db.sarees[sareeIdx].lockedBySession = null;
        }
      }
      await writeDb(db);
    }
  }

  return NextResponse.json({ received: true, event: eventType });
}
