import { NextResponse } from "next/server";
import { readDb, writeDb } from "@/lib/db";

export async function PATCH(
  req: Request,
  context: { params: Promise<{ id: string }> }
) {
  const { id } = await context.params;
  const body = await req.json();
  const db = await readDb();

  const idx = db.sarees.findIndex((s) => s.id === id);
  if (idx === -1) {
    return NextResponse.json({ error: "Saree not found" }, { status: 404 });
  }

  db.sarees[idx] = {
    ...db.sarees[idx],
    ...body,
    id: db.sarees[idx].id,
  };
  await writeDb(db);

  return NextResponse.json({ saree: db.sarees[idx] });
}

export async function DELETE(
  _req: Request,
  context: { params: Promise<{ id: string }> }
) {
  const { id } = await context.params;
  const db = await readDb();
  const exists = db.sarees.some((s) => s.id === id);
  if (!exists) {
    return NextResponse.json({ error: "Saree not found" }, { status: 404 });
  }
  db.sarees = db.sarees.filter((s) => s.id !== id);
  await writeDb(db);
  return NextResponse.json({ deleted: true });
}
