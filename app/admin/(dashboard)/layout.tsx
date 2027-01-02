import type { Metadata } from "next";
import { Suspense, type ReactNode } from "react";
import { AdminSidebar } from "@/components/admin/admin-sidebar";
import { NotificationsBell } from "@/components/admin/notifications-bell";
import { SavedNotice } from "@/components/admin/saved-notice";
import { getSession } from "@/lib/session";
import { getNotifications } from "@/lib/db/notifications";

export const metadata: Metadata = {
  title: { template: "%s · TheTripi admin", default: "TheTripi admin" },
  robots: { index: false, follow: false },
};

export default async function AdminDashboardLayout({ children }: { children: ReactNode }) {
  const [session, notifications] = await Promise.all([getSession(), getNotifications()]);

  return (
    <div className="flex min-h-screen bg-muted/30">
      <AdminSidebar
        name={session?.name ?? ""}
        role={session?.role ?? "STAFF"}
        advanced={process.env.ADMIN_ADVANCED_MODULES === "1"}
      />
      <main className="flex-1 overflow-y-auto">
        <div className="relative flex h-14 items-center justify-end bg-white pr-6 pl-16 shadow-sm lg:pl-6">
          <NotificationsBell items={notifications.items} count={notifications.count} />
          <div className="absolute inset-x-0 bottom-0 h-0.5 bg-gradient-to-r from-navy via-brand-blue to-brand-orange" />
        </div>
        <Suspense>
          <SavedNotice />
        </Suspense>
        <div className="mx-auto max-w-6xl px-6 py-8">{children}</div>
      </main>
    </div>
  );
}
