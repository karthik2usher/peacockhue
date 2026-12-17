import { readDb } from "@/lib/db";
import { getActiveCountry } from "@/lib/geo";
import { calculateDisplayPrice } from "@/lib/pricing";
import { CustomisationStudioClient } from "@/components/CustomisationStudioClient";

export const dynamic = "force-dynamic";

export default async function CustomisationPage() {
  const db = await readDb();
  const activeCountry = await getActiveCountry();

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
    <CustomisationStudioClient
      fallPicoFormatted={fallPicoPrice.formatted}
      tasselsFormatted={tasselsPrice.formatted}
    />
  );
}
