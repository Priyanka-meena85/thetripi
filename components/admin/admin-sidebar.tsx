"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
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
  HelpCircle,
  Globe2,
  Mail,
  LogOut,
  ExternalLink,
  Menu,
  X,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { logoutAction } from "@/lib/actions/auth";

type NavItem = { href: string; label: string; icon: typeof LayoutDashboard; exact: boolean };

/**
 * Grouped by the job at hand. "More tools" holds modules TheTripi doesn't use day to day
 * (quotations, refunds, vendors, tickets, campaigns, newsletter, reports): they only show
 * when ADMIN_ADVANCED_MODULES=1. The pages still work by URL either way.
 */
const GROUPS: { label?: string; advanced?: boolean; items: NavItem[] }[] = [
  { items: [{ href: "/admin", label: "Dashboard", icon: LayoutDashboard, exact: true }] },
  {
    label: "Sales",
    items: [
      { href: "/admin/leads", label: "Leads", icon: Users2, exact: false },
      { href: "/admin/bookings", label: "Bookings", icon: CalendarCheck, exact: false },
      { href: "/admin/customers", label: "Customers", icon: Contact, exact: false },
      { href: "/admin/payments", label: "Payments", icon: Wallet, exact: false },
    ],
  },
  {
    label: "Trips",
    items: [
      { href: "/admin/packages", label: "Packages", icon: Package, exact: false },
      { href: "/admin/destinations", label: "Destinations", icon: Globe2, exact: false },
    ],
  },
  {
    label: "Website",
    items: [
      { href: "/admin/faqs", label: "FAQs", icon: HelpCircle, exact: true },
      { href: "/admin/gallery", label: "Gallery", icon: Images, exact: true },
      { href: "/admin/reviews", label: "Reviews", icon: Star, exact: false },
      { href: "/admin/blogs", label: "Blogs", icon: Newspaper, exact: false },
      { href: "/admin/categories", label: "Blog categories", icon: Tag, exact: false },
    ],
  },
  {
    label: "More tools",
    advanced: true,
    items: [
      { href: "/admin/quotations", label: "Quotations", icon: FileText, exact: false },
      { href: "/admin/refunds", label: "Refunds", icon: Undo2, exact: false },
      { href: "/admin/vendors", label: "Vendors", icon: Truck, exact: false },
      { href: "/admin/tickets", label: "Support tickets", icon: LifeBuoy, exact: false },
      { href: "/admin/campaigns", label: "Campaigns", icon: Megaphone, exact: false },
      { href: "/admin/newsletter", label: "Newsletter", icon: Mail, exact: true },
      { href: "/admin/reports", label: "Reports", icon: BarChart3, exact: false },
    ],
  },
];

function GroupLabel({ children }: { children: string }) {
  return (
    <p className="mt-3 mb-1 px-3.5 text-[10px] font-semibold tracking-[0.14em] text-white/35 uppercase">{children}</p>
  );
}

function NavLink({
  href,
  label,
  icon: Icon,
  active,
  onNavigate,
}: {
  href: string;
  label: string;
  icon: typeof LayoutDashboard;
  active: boolean;
  onNavigate?: () => void;
}) {
  return (
    <Link
      href={href}
      onClick={onNavigate}
      className={cn(
        "group relative flex items-center gap-2.5 rounded-lg py-1.5 pr-3 pl-3.5 text-sm font-medium transition-colors",
        active ? "bg-white/10 text-white" : "text-white/55 hover:bg-white/5 hover:text-white"
      )}
    >
      <span
        className={cn(
          "absolute top-1/2 left-0 h-5 w-[3px] -translate-y-1/2 rounded-full bg-brand-orange transition-opacity",
          active ? "opacity-100" : "opacity-0"
        )}
      />
      <Icon className={cn("size-4 shrink-0", active ? "text-brand-blue" : "text-white/40 group-hover:text-white/70")} />
      <span className="truncate">{label}</span>
    </Link>
  );
}

export function AdminSidebar({
  name,
  role,
  advanced = false,
}: {
  name: string;
  role: string;
  advanced?: boolean;
}) {
  const pathname = usePathname();
  const initial = name ? name.charAt(0).toUpperCase() : "?";
  const [mobileOpen, setMobileOpen] = useState(false);
  const closeMobile = () => setMobileOpen(false);

  return (
    <>
      <button
        type="button"
        onClick={() => setMobileOpen(true)}
        aria-label="Open menu"
        className="fixed top-3 left-3 z-30 flex size-10 items-center justify-center rounded-lg bg-navy text-white shadow-md lg:hidden"
      >
        <Menu className="size-5" />
      </button>

      {mobileOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/40 lg:hidden"
          onClick={() => setMobileOpen(false)}
          aria-hidden
        />
      )}

      <aside
        className={cn(
          "fixed inset-y-0 left-0 z-50 flex h-screen w-64 shrink-0 flex-col overflow-hidden bg-gradient-to-b from-navy via-navy to-[#0a1930] transition-transform duration-200 lg:sticky lg:top-0 lg:z-auto lg:translate-x-0",
          mobileOpen ? "translate-x-0" : "-translate-x-full"
        )}
      >
        <div
          className="pointer-events-none absolute -top-24 -right-20 size-64 rounded-full bg-brand-blue/20 blur-3xl"
          aria-hidden
        />
        <div
          className="pointer-events-none absolute bottom-0 -left-16 size-56 rounded-full bg-brand-orange/10 blur-3xl"
          aria-hidden
        />

        <div className="relative flex h-14 shrink-0 items-center gap-2.5 border-b border-white/10 px-5">
          <Image src="/logo.png" alt="TheTripi" width={140} height={55} className="h-7 w-auto brightness-0 invert" />
          <span className="ml-auto rounded-full bg-brand-orange/15 px-2 py-0.5 text-[10px] font-semibold tracking-wide text-brand-orange uppercase">
            Admin
          </span>
          <button
            type="button"
            onClick={() => setMobileOpen(false)}
            aria-label="Close menu"
            className="flex size-7 shrink-0 items-center justify-center rounded-md text-white/60 hover:bg-white/10 hover:text-white lg:hidden"
          >
            <X className="size-4" />
          </button>
        </div>

        <nav className="relative flex flex-1 flex-col gap-px overflow-y-auto px-3 py-3">
          {GROUPS.filter((g) => advanced || !g.advanced).map((group) => (
            <div key={group.label ?? "top"} className="flex flex-col gap-px">
              {group.label && <GroupLabel>{group.label}</GroupLabel>}
              {group.items.map(({ href, label, icon, exact }) => (
                <NavLink
                  key={href}
                  href={href}
                  label={label}
                  icon={icon}
                  active={exact ? pathname === href : pathname.startsWith(href)}
                  onNavigate={closeMobile}
                />
              ))}
            </div>
          ))}
          {role === "OWNER" && <GroupLabel>Owner</GroupLabel>}
          {role === "OWNER" && (
            <NavLink
              href="/admin/staff"
              label="Staff"
              icon={UserCog}
              active={pathname.startsWith("/admin/staff")}
              onNavigate={closeMobile}
            />
          )}
          {role === "OWNER" && (
            <NavLink
              href="/admin/settings"
              label="Settings"
              icon={Settings}
              active={pathname.startsWith("/admin/settings")}
              onNavigate={closeMobile}
            />
          )}
        </nav>

        <div className="relative flex flex-col gap-1 border-t border-white/10 p-3">
          <div className="flex items-center gap-2.5 px-2 py-1.5">
            <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-brand-orange to-brand-orange-dark text-xs font-bold text-white">
              {initial}
            </span>
            <div className="min-w-0">
              <p className="truncate text-sm font-medium text-white">{name}</p>
              <p className="text-xs text-white/50">{role === "OWNER" ? "Owner" : "Staff"}</p>
            </div>
          </div>
          <Link
            href="/"
            target="_blank"
            className="flex items-center gap-2.5 rounded-lg px-3 py-1.5 text-sm font-medium text-white/55 transition-colors hover:bg-white/5 hover:text-white"
          >
            <ExternalLink className="size-4" />
            View site
          </Link>
          <form action={logoutAction}>
            <button
              type="submit"
              className="flex w-full items-center gap-2.5 rounded-lg px-3 py-1.5 text-sm font-medium text-white/55 transition-colors hover:bg-white/5 hover:text-rose-300"
            >
              <LogOut className="size-4" />
              Log out
            </button>
          </form>
        </div>
      </aside>
    </>
  );
}
