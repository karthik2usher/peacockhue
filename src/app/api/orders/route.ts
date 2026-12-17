import { NextResponse } from "next/server";
import { readDb, writeDb } from "@/lib/db";

export async function GET() {
  const db = await readDb();
  return NextResponse.json({ orders: db.orders });
}

export async function PATCH(req: Request) {
  const body = await req.json();
  const db = await readDb();
  const idx = db.orders.findIndex((o) => o.id === body.id);
  if (idx === -1) {
    return NextResponse.json({ error: "Order not found" }, { status: 404 });
  }

  db.orders[idx] = {
    ...db.orders[idx],
    ...(body.fulfilmentStatus ? { fulfilmentStatus: body.fulfilmentStatus } : {}),
    ...(body.tailoringStatus ? { tailoringStatus: body.tailoringStatus } : {}),
  };

  await writeDb(db);
  return NextResponse.json({ order: db.orders[idx] });
}
