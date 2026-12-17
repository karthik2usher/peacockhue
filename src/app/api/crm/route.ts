import { NextResponse } from "next/server";
import { readDb, writeDb } from "@/lib/db";
import type { B2BLead } from "@/lib/types";

export async function GET() {
  const db = await readDb();
  return NextResponse.json({
    customers: db.customers,
    b2bLeads: db.b2bLeads,
    orders: db.orders,
  });
}

export async function POST(req: Request) {
  const body = await req.json();
  const db = await readDb();

  if (!body.companyName || !body.contactName || !body.email) {
    return NextResponse.json(
      { error: "Company name, contact name, and email are required." },
      { status: 400 }
    );
  }

  const newLead: B2BLead = {
    id: `b2b-${Date.now()}`,
    companyName: String(body.companyName),
    contactName: String(body.contactName),
    email: String(body.email),
    phone: String(body.phone || ""),
    country: String(body.country || "India"),
    estimatedVolume: String(body.estimatedVolume || "10–15 pieces"),
    interest: String(body.interest || "Party Wear & Casual Silk"),
    stage: "New Lead",
    followUpDate: body.followUpDate ? String(body.followUpDate) : undefined,
    notes: String(body.notes || ""),
    createdAt: new Date().toISOString(),
  };

  db.b2bLeads.unshift(newLead);
  await writeDb(db);

  return NextResponse.json({ lead: newLead }, { status: 201 });
}

export async function PATCH(req: Request) {
  const body = await req.json();
  const db = await readDb();

  if (body.type === "b2b") {
    const idx = db.b2bLeads.findIndex((l) => l.id === body.id);
    if (idx === -1) {
      return NextResponse.json({ error: "Lead not found" }, { status: 404 });
    }
    db.b2bLeads[idx] = {
      ...db.b2bLeads[idx],
      ...(body.stage ? { stage: body.stage } : {}),
      ...(typeof body.notes === "string" ? { notes: body.notes } : {}),
      ...(typeof body.followUpDate === "string"
        ? { followUpDate: body.followUpDate }
        : {}),
    };
    await writeDb(db);
    return NextResponse.json({ lead: db.b2bLeads[idx] });
  }

  if (body.type === "customer") {
    const idx = db.customers.findIndex((c) => c.id === body.id);
    if (idx === -1) {
      return NextResponse.json({ error: "Customer not found" }, { status: 404 });
    }
    db.customers[idx] = {
      ...db.customers[idx],
      ...(typeof body.notes === "string" ? { notes: body.notes } : {}),
      ...(typeof body.isVip === "boolean" ? { isVip: body.isVip } : {}),
    };
    await writeDb(db);
    return NextResponse.json({ customer: db.customers[idx] });
  }

  return NextResponse.json({ error: "Invalid update type" }, { status: 400 });
}
