import type { CurrencyCode, MultiplierSettings } from "./types";

export interface CountryInfo {
  code: string;
  name: string;
  currency: CurrencyCode;
  isEuOrUk: boolean;
  shippingBanner: string;
  deliveryEstimate: string;
  customsNote: string;
}

export const SUPPORTED_COUNTRIES: CountryInfo[] = [
  {
    code: "IN",
    name: "India",
    currency: "INR",
    isEuOrUk: false,
    shippingBanner: "Complimentary Insured Pan-India Delivery • 3–5 Business Days",
    deliveryEstimate: "3–5 Business Days via Blue Dart / Delhivery",
    customsNote: "Inclusive of GST. Zero hidden charges.",
  },
  {
    code: "US",
    name: "United States",
    currency: "USD",
    isEuOrUk: false,
    shippingBanner: "Express Worldwide Shipping to USA • 5–7 Business Days",
    deliveryEstimate: "5–7 Business Days via Envia / Aramex Express",
    customsNote:
      "Import duties or local customs taxes, if applicable in the destination country, are borne by the buyer.",
  },
  {
    code: "CA",
    name: "Canada",
    currency: "USD",
    isEuOrUk: false,
    shippingBanner: "Express Worldwide Shipping to Canada • 5–8 Business Days",
    deliveryEstimate: "5–8 Business Days via Envia / Aramex Express",
    customsNote:
      "Import duties or local customs taxes, if applicable in Canada, are borne by the buyer.",
  },
  {
    code: "GB",
    name: "United Kingdom",
    currency: "USD",
    isEuOrUk: true,
    shippingBanner: "Express Insured Delivery to UK • 5–7 Business Days",
    deliveryEstimate: "5–7 Business Days via Envia / Aramex Express",
    customsNote:
      "UK VAT & import duties, if applicable upon arrival, are borne by the buyer.",
  },
  {
    code: "AE",
    name: "United Arab Emirates",
    currency: "USD",
    isEuOrUk: false,
    shippingBanner: "Express Delivery to UAE • 3–5 Business Days",
    deliveryEstimate: "3–5 Business Days via Envia / Aramex Express",
    customsNote:
      "UAE customs duties/VAT, if applicable upon arrival, are borne by the buyer.",
  },
  {
    code: "EU",
    name: "European Union",
    currency: "USD",
    isEuOrUk: true,
    shippingBanner: "Express Insured Delivery across EU • 5–8 Business Days",
    deliveryEstimate: "5–8 Business Days via Envia International",
    customsNote:
      "EU VAT & import duties upon customs clearance are borne by the buyer.",
  },
  {
    code: "AU",
    name: "Australia",
    currency: "USD",
    isEuOrUk: false,
    shippingBanner: "Express Delivery to Australia • 5–8 Business Days",
    deliveryEstimate: "5–8 Business Days via Envia Express",
    customsNote:
      "Australian import duties/GST, if applicable, are borne by the buyer.",
  },
  {
    code: "NZ",
    name: "New Zealand",
    currency: "USD",
    isEuOrUk: false,
    shippingBanner: "Express Delivery to New Zealand • 6–9 Business Days",
    deliveryEstimate: "6–9 Business Days via Envia Express",
    customsNote:
      "New Zealand import duties/GST, if applicable, are borne by the buyer.",
  },
];

const EU_COUNTRY_CODES = new Set([
  "AT", "BE", "BG", "HR", "CY", "CZ", "DK", "EE", "FI", "FR",
  "DE", "GR", "HU", "IE", "IT", "LV", "LT", "LU", "MT", "NL",
  "PL", "PT", "RO", "SK", "SI", "ES", "SE", "EU",
]);

export function normalizeCountryCode(rawCode?: string | null): string {
  const code = (rawCode || "IN").trim().toUpperCase();
  if (code === "IN") return "IN";
  if (EU_COUNTRY_CODES.has(code)) return "EU";
  if (SUPPORTED_COUNTRIES.some((c) => c.code === code)) return code;
  return "US"; // Fallback international region priced in USD
}

export function getCountryInfo(rawCode?: string | null): CountryInfo {
  const normalized = normalizeCountryCode(rawCode);
  return (
    SUPPORTED_COUNTRIES.find((c) => c.code === normalized) ||
    SUPPORTED_COUNTRIES[0]
  );
}

export function calculateDisplayPrice(
  baseInrPrice: number,
  rawCountryCode: string | null | undefined,
  settings: MultiplierSettings
): {
  currency: CurrencyCode;
  amount: number;
  formatted: string;
  multiplierApplied: number;
  countryCode: string;
} {
  const countryCode = normalizeCountryCode(rawCountryCode);

  if (countryCode === "IN") {
    return {
      currency: "INR",
      amount: baseInrPrice,
      formatted: `₹${baseInrPrice.toLocaleString("en-IN")}`,
      multiplierApplied: 1,
      countryCode,
    };
  }

  const multiplier =
    settings.countryMultipliers[countryCode] ??
    settings.defaultInternationalMultiplier;
  const rawUsd = (baseInrPrice * multiplier) / settings.inrToUsdRate;
  const step = Math.max(1, settings.roundingStepUsd || 5);
  const roundedUsd = Math.ceil(rawUsd / step) * step;

  return {
    currency: "USD",
    amount: roundedUsd,
    formatted: `$${roundedUsd.toLocaleString("en-US")}`,
    multiplierApplied: multiplier,
    countryCode,
  };
}

export function formatMoney(amount: number, currency: CurrencyCode): string {
  if (currency === "INR") {
    return `₹${amount.toLocaleString("en-IN")}`;
  }
  return `$${amount.toLocaleString("en-US")}`;
}
