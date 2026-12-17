import type { Metadata } from "next";
import "./globals.css";
import { getActiveCountry } from "@/lib/geo";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { GdprBanner } from "@/components/GdprBanner";
import { FloatingWhatsApp } from "@/components/FloatingWhatsApp";
import { BagDrawer } from "@/components/BagDrawer";
import { StylistPopupModal } from "@/components/StylistPopupModal";

export const metadata: Metadata = {
  title: "PeacockHue | Pure Silk Hand-Embroidered 1-of-1 Sarees",
  description:
    "Handmade pure silk sarees with custom embroidery for Casual & Party Wear. Every design is a singular 1-of-1 piece, shipped across India and worldwide.",
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const activeCountry = await getActiveCountry();

  return (
    <html lang="en">
      <body className="min-h-screen flex flex-col bg-[#FAF7F2] text-[#1C1917] font-sans antialiased">
        <SiteHeader activeCountry={activeCountry} />
        <main className="flex-1">{children}</main>
        <SiteFooter activeCountry={activeCountry} />
        <BagDrawer countryCode={activeCountry.code} />
        <StylistPopupModal countryCode={activeCountry.code} />
        <FloatingWhatsApp />
        <GdprBanner showForRegion={activeCountry.isEuOrUk} />
      </body>
    </html>
  );
}
