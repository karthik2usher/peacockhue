import crypto from "crypto";
import { cookies } from "next/headers";

export const ADMIN_COOKIE = "ph_admin_session";

function getSecret(): string {
  return (
    process.env.ADMIN_SESSION_SECRET ||
    process.env.SUPABASE_SERVICE_ROLE_KEY ||
    "peacockhue_dev_admin_secret_2027"
  );
}

export function signAdminToken(role: "owner" | "staff", email: string): string {
  const payload = Buffer.from(
    JSON.stringify({ role, email, exp: Date.now() + 1000 * 60 * 60 * 24 * 7 })
  ).toString("base64url");
  const sig = crypto
    .createHmac("sha256", getSecret())
    .update(payload)
    .digest("base64url");
  return `${payload}.${sig}`;
}

export function verifyAdminToken(
  token?: string | null
): { role: "owner" | "staff"; email: string } | null {
  if (!token || !token.includes(".")) return null;
  const [payload, sig] = token.split(".");
  const expected = crypto
    .createHmac("sha256", getSecret())
    .update(payload)
    .digest("base64url");
  if (sig !== expected) return null;
  try {
    const data = JSON.parse(Buffer.from(payload, "base64url").toString("utf-8"));
    if (data.exp && data.exp < Date.now()) return null;
    if (data.role !== "owner" && data.role !== "staff") return null;
    return { role: data.role, email: String(data.email || "") };
  } catch {
    return null;
  }
}

export async function getAdminSession() {
  const store = await cookies();
  const token = store.get(ADMIN_COOKIE)?.value;
  return verifyAdminToken(token);
}
