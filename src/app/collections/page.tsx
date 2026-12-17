import { readDb } from "@/lib/db";
import { getActiveCountry } from "@/lib/geo";
import { CollectionsClient } from "@/components/CollectionsClient";

export const dynamic = "force-dynamic";

export default async function CollectionsPage({
  searchParams,
}: {
  searchParams: Promise<{ occasion?: string; brand?: string; status?: string }>;
}) {
  const params = await searchParams;
  const db = await readDb();
  const activeCountry = await getActiveCountry();

  return (
    <CollectionsClient
      sarees={db.sarees}
      countryCode={activeCountry.code}
      countryName={activeCountry.name}
      currency={activeCountry.currency}
      settings={db.settings}
      initialOccasion={params.occasion || "All"}
      initialBrand={params.brand || "All"}
      initialStatus={params.status || "All"}
    />
  );
}
