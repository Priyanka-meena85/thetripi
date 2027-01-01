import type { ReactNode } from "react";
import { AdminSidebar } from "@/components/admin/admin-sidebar";
import { NotificationsBell } from "@/components/admin/notifications-bell";
import { getSession } from "@/lib/session";
import { getNotifications } from "@/lib/db/notifications";

export default async function AdminDashboardLayout({ children }: { children: ReactNode }) {
  const [session, notifications] = await Promise.all([getSession(), getNotifications()]);

  return (
    <div className="flex min-h-screen bg-muted/30">
      <AdminSidebar name={session?.name ?? ""} role={session?.role ?? "STAFF"} />
      <main className="flex-1 overflow-y-auto">
        <div className="flex h-14 items-center justify-end border-b border-border bg-white px-6">
          <NotificationsBell items={notifications.items} count={notifications.count} />
        </div>
        <div className="mx-auto max-w-6xl px-6 py-8">{children}</div>
      </main>
    </div>
  );
}
