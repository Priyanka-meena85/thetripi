import type { ReactNode } from "react";
import { AdminSidebar } from "@/components/admin/admin-sidebar";
import { getSession } from "@/lib/session";

export default async function AdminDashboardLayout({ children }: { children: ReactNode }) {
  const session = await getSession();

  return (
    <div className="flex min-h-screen bg-muted/30">
      <AdminSidebar name={session?.name ?? ""} role={session?.role ?? "STAFF"} />
      <main className="flex-1 overflow-y-auto">
        <div className="mx-auto max-w-6xl px-6 py-8">{children}</div>
      </main>
    </div>
  );
}
