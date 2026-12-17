import { NextResponse } from "next/server";
import { ADMIN_COOKIE, signAdminToken } from "@/lib/adminAuth";

export async function POST(req: Request) {
  const body = await req.json();
  const email = String(body.email || "").trim().toLowerCase();
  const password = String(body.password || "");

  const ownerEmail = (
    process.env.ADMIN_OWNER_EMAIL || "owner@peacockhue.com"
  ).toLowerCase();
  const ownerPass = process.env.ADMIN_OWNER_PASSWORD || "peacockhue2027";

  const staffEmail = (
    process.env.ADMIN_STAFF_EMAIL || "staff@peacockhue.com"
  ).toLowerCase();
  const staffPass = process.env.ADMIN_STAFF_PASSWORD || "staff2027";

  let role: "owner" | "staff" | null = null;
  if (email === ownerEmail && password === ownerPass) {
    role = "owner";
  } else if (email === staffEmail && password === staffPass) {
    role = "staff";
  }

  if (!role) {
    return NextResponse.json(
      { error: "Invalid studio email or password." },
      { status: 401 }
    );
  }

  const token = signAdminToken(role, email);
  const res = NextResponse.json({ role, email });
  res.cookies.set(ADMIN_COOKIE, token, {
    httpOnly: true,
    sameSite: "lax",
    path: "/",
    maxAge: 60 * 60 * 24 * 7,
  });
  return res;
}
