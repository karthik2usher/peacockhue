import { NextResponse } from "next/server";
import { readDb, writeDb } from "@/lib/db";
import type { Saree } from "@/lib/types";

export async function GET() {
  const db = await readDb();
  return NextResponse.json({
    sarees: db.sarees,
    settings: db.settings,
  });
}

export async function POST(req: Request) {
  const body = await req.json();
  const db = await readDb();

  const title = String(body.title || "").trim();
  const baseInrPrice = Number(body.baseInrPrice || 0);
  if (!title || baseInrPrice <= 0) {
    return NextResponse.json(
      { error: "Title and valid base INR price are required." },
      { status: 400 }
    );
  }

  const id = `sar-${Date.now()}`;
  const slug =
    title
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/(^-|-$)/g, "") +
    `-${Math.floor(100 + Math.random() * 900)}`;

  const newSaree: Saree = {
    id,
    sku: String(body.sku || `PH-${Date.now().toString().slice(-4)}`),
    title,
    slug,
    occasion: body.occasion === "Party Wear" ? "Party Wear" : "Casual Wear",
    tier: body.tier === "Premium" ? "Premium" : "Standard",
    baseInrPrice,
    color: String(body.color || "Peacock Teal"),
    silkType: String(body.silkType || "Pure Mulberry Silk"),
    embroideryCraft: String(body.embroideryCraft || "Hand-worked Resham & Zardozi"),
    blouseDetails: String(
      body.blouseDetails || "1m Pure Silk Unstitched Blouse Piece"
    ),
    dimensions: String(body.dimensions || "5.5m Saree + 1m Blouse Piece"),
    weightGrams: Number(body.weightGrams || 550),
    careInstructions: String(
      body.careInstructions || "Dry clean only. Store in unbleached muslin."
    ),
    description: String(
      body.description ||
        "Handcrafted 1-of-1 pure silk saree with bespoke hand embroidery."
    ),
    images:
      Array.isArray(body.images) && body.images.length > 0
        ? body.images
        : ["/images/sarees/teal-resham.jpg", "/images/sarees/detail-weave.svg"],
    videoUrl: body.videoUrl ? String(body.videoUrl) : undefined,
    status: "available",
    featured: Boolean(body.featured),
    createdAt: new Date().toISOString(),
  };

  db.sarees.unshift(newSaree);
  await writeDb(db);

  return NextResponse.json({ saree: newSaree }, { status: 201 });
}
