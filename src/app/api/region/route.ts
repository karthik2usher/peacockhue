import { NextResponse } from "next/server";
import { REGION_COOKIE, getActiveCountry } from "@/lib/geo";
import { normalizeCountryCode } from "@/lib/pricing";

export async function GET() {
  const country = await getActiveCountry();
  return NextResponse.json({ country });
}

export async function POST(req: Request) {
  const body = await req.json();
  const normalized = normalizeCountryCode(body?.countryCode);
  const res = NextResponse.json({ countryCode: normalized });
  res.cookies.set(REGION_COOKIE, normalized, {
    path: "/",
    maxAge: 60 * 60 * 24 * 30,
    sameSite: "lax",
  });
  return res;
}
