import { readDb } from "@/lib/db";
import { AdminDashboardClient } from "@/components/AdminDashboardClient";

export const dynamic = "force-dynamic";

export default async function AdminPage() {
  const db = await readDb();

  return (
    <AdminDashboardClient
      initialSarees={db.sarees}
      initialOrders={db.orders}
      initialCustomers={db.customers}
      initialB2BLeads={db.b2bLeads}
      initialMessages={db.messageThreads}
      initialNotifications={db.notifications}
      initialSettings={db.settings}
    />
  );
}
