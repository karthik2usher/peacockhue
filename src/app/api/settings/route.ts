import { NextResponse } from "next/server";
import { readDb, writeDb } from "@/lib/db";

export async function GET() {
  const db = await readDb();
  return NextResponse.json({ settings: db.settings });
}

export async function PATCH(req: Request) {
  const body = await req.json();
  const db = await readDb();

  db.settings = {
    ...db.settings,
    inrToUsdRate: Number(body.inrToUsdRate ?? db.settings.inrToUsdRate),
    roundingStepUsd: Number(body.roundingStepUsd ?? db.settings.roundingStepUsd),
    defaultInternationalMultiplier: Number(
      body.defaultInternationalMultiplier ??
        db.settings.defaultInternationalMultiplier
    ),
    countryMultipliers: {
      ...db.settings.countryMultipliers,
      ...(body.countryMultipliers || {}),
    },
    showSoldArchive:
      typeof body.showSoldArchive === "boolean"
        ? body.showSoldArchive
        : db.settings.showSoldArchive,
    fallPicoFeeInr: Number(
      body.fallPicoFeeInr ?? db.settings.fallPicoFeeInr ?? 750
    ),
    tasselsFeeInr: Number(
      body.tasselsFeeInr ?? db.settings.tasselsFeeInr ?? 1200
    ),
  };

  await writeDb(db);
  return NextResponse.json({ settings: db.settings });
}
