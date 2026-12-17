import { readDb } from "@/lib/db";
import { getAdminSession } from "@/lib/adminAuth";
import { AdminDashboardClient } from "@/components/AdminDashboardClient";
import { AdminLoginClient } from "@/components/AdminLoginClient";

export const dynamic = "force-dynamic";

export default async function AdminPage() {
  const session = await getAdminSession();
  if (!session) {
    return <AdminLoginClient />;
  }

  const db = await readDb();

  return (
    <AdminDashboardClient
      initialRole={session.role}
      adminEmail={session.email}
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
