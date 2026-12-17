import { notFound } from "next/navigation";
import { readDb } from "@/lib/db";
import { getActiveCountry } from "@/lib/geo";
import { calculateDisplayPrice } from "@/lib/pricing";
import { SareeDetailClient } from "@/components/SareeDetailClient";

export const dynamic = "force-dynamic";

export default async function SareeDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const db = await readDb();
  const activeCountry = await getActiveCountry();

  const saree = db.sarees.find((s) => s.slug === slug);
  if (!saree) {
    notFound();
  }

  const hasSale =
    Boolean(saree.saleInrPrice) &&
    Number(saree.saleInrPrice) < saree.baseInrPrice;

  const baseDisplayPrice = calculateDisplayPrice(
    saree.baseInrPrice,
    activeCountry.code,
    db.settings
  );
  const saleDisplayPrice = hasSale
    ? calculateDisplayPrice(
        Number(saree.saleInrPrice),
        activeCountry.code,
        db.settings
      )
    : null;

  const fallPicoPrice = calculateDisplayPrice(
    db.settings.fallPicoFeeInr ?? 750,
    activeCountry.code,
    db.settings
  );
  const tasselsPrice = calculateDisplayPrice(
    db.settings.tasselsFeeInr ?? 1200,
    activeCountry.code,
    db.settings
  );

  return (
    <SareeDetailClient
      saree={saree}
      baseDisplayPrice={baseDisplayPrice}
      saleDisplayPrice={saleDisplayPrice}
      fallPicoPrice={fallPicoPrice}
      tasselsPrice={tasselsPrice}
      initialCountryCode={activeCountry.code}
    />
  );
}
