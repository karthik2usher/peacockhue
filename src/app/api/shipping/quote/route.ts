import { NextResponse } from "next/server";
import { getEnviaShippingOptions } from "@/lib/integrations";
import { normalizeCountryCode } from "@/lib/pricing";

export async function POST(req: Request) {
  const body = await req.json();
  const countryCode = normalizeCountryCode(body.countryCode);
  const weightGrams = Number(body.weightGrams || 550);
  const postalCode = String(body.postalCode || "");

  const quote = await getEnviaShippingOptions({
    countryCode,
    postalCode,
    weightGrams,
  });

  return NextResponse.json(quote);
}
