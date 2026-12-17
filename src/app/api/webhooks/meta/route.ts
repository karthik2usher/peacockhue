import { NextResponse } from "next/server";
import { readDb, writeDb } from "@/lib/db";
import type { MessageThread } from "@/lib/types";

/**
 * Meta Graph API Webhook (Instagram DMs & Facebook Messenger)
 */
export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const mode = searchParams.get("hub.mode");
  const token = searchParams.get("hub.verify_token");
  const challenge = searchParams.get("hub.challenge");

  const expectedToken = process.env.META_WEBHOOK_VERIFY_TOKEN || "peacockhue_meta_verify";
  if (mode === "subscribe" && token === expectedToken) {
    return new Response(challenge || "", { status: 200 });
  }
  return NextResponse.json({ error: "Verification failed" }, { status: 403 });
}

export async function POST(req: Request) {
  const body = await req.json();
  const db = await readDb();

  const senderName = String(body.senderName || "Instagram Shopper");
  const handle = String(body.handle || `@ig_${Date.now().toString().slice(-4)}`);
  const text = String(body.text || "Interested in your pure silk saree!");
  const platform =
    body.platform === "Facebook Messenger" ? "Facebook Messenger" : "Instagram DM";

  const newThread: MessageThread = {
    id: `msg-${Date.now()}`,
    platform,
    senderName,
    handle,
    sareeSku: body.sareeSku ? String(body.sareeSku) : undefined,
    countryCode: String(body.countryCode || "IN"),
    campaignTag: String(body.campaignTag || "Instagram Organic / Ad"),
    status: "Open",
    updatedAt: new Date().toISOString(),
    messages: [
      {
        id: `m-${Date.now()}`,
        sender: "customer",
        text,
        timestamp: new Date().toISOString(),
      },
    ],
  };

  db.messageThreads.unshift(newThread);
  await writeDb(db);

  return NextResponse.json({ received: true, thread: newThread }, { status: 201 });
}
