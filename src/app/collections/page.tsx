import { readDb } from "@/lib/db";
import { getActiveCountry } from "@/lib/geo";
import { CollectionsClient } from "@/components/CollectionsClient";

export const dynamic = "force-dynamic";

export default async function CollectionsPage({
  searchParams,
}: {
  searchParams: Promise<{ occasion?: string; tier?: string; status?: string }>;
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
      initialTier={params.tier || "All"}
      initialStatus={params.status || "All"}
    />
  );
}
