"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Newspaper,
  Package,
  Tag,
  Users2,
  UserCog,
  Contact,
  FileText,
  CalendarCheck,
  Wallet,
  Undo2,
  Truck,
  Star,
  Images,
  LifeBuoy,
  Settings,
  Megaphone,
  BarChart3,
  LogOut,
  ExternalLink,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { logoutAction } from "@/lib/actions/auth";

const NAV = [
  { href: "/admin", label: "Dashboard", icon: LayoutDashboard, exact: true },
  { href: "/admin/leads", label: "Leads", icon: Users2, exact: false },
  { href: "/admin/customers", label: "Customers", icon: Contact, exact: false },
  { href: "/admin/quotations", label: "Quotations", icon: FileText, exact: false },
  { href: "/admin/bookings", label: "Bookings", icon: CalendarCheck, exact: false },
  { href: "/admin/payments", label: "Payments", icon: Wallet, exact: false },
  { href: "/admin/refunds", label: "Refunds", icon: Undo2, exact: false },
  { href: "/admin/vendors", label: "Vendors", icon: Truck, exact: false },
  { href: "/admin/blogs", label: "Blogs", icon: Newspaper, exact: false },
  { href: "/admin/categories", label: "Categories", icon: Tag, exact: false },
  { href: "/admin/packages", label: "Packages", icon: Package, exact: false },
  { href: "/admin/reviews", label: "Reviews", icon: Star, exact: false },
  { href: "/admin/gallery", label: "Gallery", icon: Images, exact: true },
  { href: "/admin/tickets", label: "Support tickets", icon: LifeBuoy, exact: false },
  { href: "/admin/campaigns", label: "Campaigns", icon: Megaphone, exact: false },
  { href: "/admin/reports", label: "Reports", icon: BarChart3, exact: false },
] as const;

export function AdminSidebar({ name, role }: { name: string; role: string }) {
  const pathname = usePathname();

  return (
    <aside className="flex h-screen w-60 shrink-0 flex-col border-r border-border bg-white">
      <div className="flex h-16 items-center border-b border-border px-5">
        <span className="font-heading text-lg font-bold text-navy">TheTripi</span>
        <span className="ml-1.5 rounded-full bg-brand-orange/10 px-2 py-0.5 text-[10px] font-semibold tracking-wide text-brand-orange uppercase">
          Admin
        </span>
      </div>

      <nav className="flex flex-1 flex-col gap-1 overflow-y-auto p-3">
        {NAV.map(({ href, label, icon: Icon, exact }) => {
          const active = exact ? pathname === href : pathname.startsWith(href);
          return (
            <Link
              key={href}
              href={href}
              className={cn(
                "flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm font-medium transition-colors",
                active ? "bg-brand-blue/10 text-navy" : "text-foreground/70 hover:bg-muted hover:text-navy"
              )}
            >
              <Icon className="size-4" />
              {label}
            </Link>
          );
        })}
        {role === "OWNER" && (
          <Link
            href="/admin/staff"
            className={cn(
              "flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm font-medium transition-colors",
              pathname.startsWith("/admin/staff")
                ? "bg-brand-blue/10 text-navy"
                : "text-foreground/70 hover:bg-muted hover:text-navy"
            )}
          >
            <UserCog className="size-4" />
            Staff
          </Link>
        )}
        {role === "OWNER" && (
          <Link
            href="/admin/settings"
            className={cn(
              "flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm font-medium transition-colors",
              pathname.startsWith("/admin/settings")
                ? "bg-brand-blue/10 text-navy"
                : "text-foreground/70 hover:bg-muted hover:text-navy"
            )}
          >
            <Settings className="size-4" />
            Settings
          </Link>
        )}
      </nav>

      <div className="flex flex-col gap-1 border-t border-border p-3">
        <div className="px-3 py-2">
          <p className="truncate text-sm font-medium text-foreground">{name}</p>
          <p className="text-xs text-muted-foreground">{role === "OWNER" ? "Owner" : "Staff"}</p>
        </div>
        <Link
          href="/"
          target="_blank"
          className="flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm font-medium text-foreground/70 transition-colors hover:bg-muted hover:text-navy"
        >
          <ExternalLink className="size-4" />
          View site
        </Link>
        <form action={logoutAction}>
          <button
            type="submit"
            className="flex w-full items-center gap-2.5 rounded-lg px-3 py-2 text-sm font-medium text-foreground/70 transition-colors hover:bg-muted hover:text-destructive"
          >
            <LogOut className="size-4" />
            Log out
          </button>
        </form>
      </div>
    </aside>
  );
}
