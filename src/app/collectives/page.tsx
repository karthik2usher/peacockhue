import { readDb } from "@/lib/db";
import { getActiveCountry } from "@/lib/geo";
import { CollectionsClient } from "@/components/CollectionsClient";

export const dynamic = "force-dynamic";

export default async function CollectivesPage({
  searchParams,
}: {
  searchParams: Promise<{ occasion?: string; status?: string }>;
}) {
  const params = await searchParams;
  const db = await readDb();
  const activeCountry = await getActiveCountry();

  const collectivesSarees = db.sarees.filter((s) => s.brand === "Collectives");

  return (
    <CollectionsClient
      sarees={collectivesSarees}
      countryCode={activeCountry.code}
      countryName={activeCountry.name}
      currency={activeCountry.currency}
      settings={db.settings}
      initialOccasion={params.occasion || "All"}
      initialBrand="Collectives"
      initialStatus={params.status || "All"}
    />
  );
}
