import { NextResponse } from "next/server";
import { readDb } from "@/lib/db";

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const email = (searchParams.get("email") || "").trim().toLowerCase();
  const db = await readDb();

  const orders = email
    ? db.orders.filter((o) => o.customerEmail.toLowerCase() === email)
    : [];
  const customer = email
    ? db.customers.find((c) => c.email.toLowerCase() === email) || null
    : null;

  return NextResponse.json({
    customer,
    orders,
    sarees: db.sarees,
    settings: db.settings,
  });
}
