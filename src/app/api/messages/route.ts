import { NextResponse } from "next/server";
import { readDb, writeDb } from "@/lib/db";

export async function GET() {
  const db = await readDb();
  return NextResponse.json({ threads: db.messageThreads });
}

export async function POST(req: Request) {
  const body = await req.json();
  const db = await readDb();
  const idx = db.messageThreads.findIndex((t) => t.id === body.threadId);
  if (idx === -1) {
    return NextResponse.json({ error: "Thread not found" }, { status: 404 });
  }

  const text = String(body.text || "").trim();
  if (!text) {
    return NextResponse.json({ error: "Message text required" }, { status: 400 });
  }

  db.messageThreads[idx].messages.push({
    id: `m-${Date.now()}`,
    sender: "atelier",
    text,
    timestamp: new Date().toISOString(),
  });
  db.messageThreads[idx].status = "Replied";
  db.messageThreads[idx].updatedAt = new Date().toISOString();

  await writeDb(db);
  return NextResponse.json({ thread: db.messageThreads[idx] });
}

export async function PATCH(req: Request) {
  const body = await req.json();
  const db = await readDb();
  const idx = db.messageThreads.findIndex((t) => t.id === body.threadId);
  if (idx === -1) {
    return NextResponse.json({ error: "Thread not found" }, { status: 404 });
  }

  if (body.status) db.messageThreads[idx].status = body.status;
  if (body.campaignTag) db.messageThreads[idx].campaignTag = body.campaignTag;

  await writeDb(db);
  return NextResponse.json({ thread: db.messageThreads[idx] });
}
