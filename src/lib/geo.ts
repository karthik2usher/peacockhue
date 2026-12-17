import { cookies, headers } from "next/headers";
import { getCountryInfo, normalizeCountryCode } from "./pricing";

export const REGION_COOKIE = "ph_country";

export async function getActiveCountry() {
  const cookieStore = await cookies();
  const manualCookie = cookieStore.get(REGION_COOKIE)?.value;

  if (manualCookie) {
    return getCountryInfo(manualCookie);
  }

  const hdrs = await headers();
  const geoHeader =
    hdrs.get("cf-ipcountry") ||
    hdrs.get("x-vercel-ip-country") ||
    hdrs.get("x-country-code") ||
    "IN";

  return getCountryInfo(normalizeCountryCode(geoHeader));
}
