import type { Metadata } from "next";
import Link from "next/link";
import { Users, TrendingUp, Percent, Newspaper, Package, ArrowRight, Clock3, Wallet, AlertCircle, CalendarCheck, Undo2 } from "lucide-react";
import { prisma } from "@/lib/db";
import { getLeadStats, getLeadsTrend, getTopPackagesByLeads, getAllLeads } from "@/lib/db/leads";
import { getBookingStats, getRevenueTrend, getBookingCountByStatus } from "@/lib/db/bookings";
import { getRecentActivity } from "@/lib/db/activity";
import { getSession } from "@/lib/session";
import { getAllPackages } from "@/lib/db/packages";
import { LEAD_STATUS_META } from "@/lib/leads";
import { BOOKING_STATUSES } from "@/lib/sales";
import { KpiCard } from "@/components/admin/kpi-card";
import { LeadsTrendChart } from "@/components/admin/charts/leads-trend-chart";
import { LeadsStatusChart } from "@/components/admin/charts/leads-status-chart";
import { TopPackagesChart } from "@/components/admin/charts/top-packages-chart";
import { RevenueTrendChart } from "@/components/admin/charts/revenue-trend-chart";
import { BookingStatusChart } from "@/components/admin/charts/booking-status-chart";
import { formatDate, formatPrice } from "@/lib/utils";


export const metadata: Metadata = { title: { absolute: "Dashboard · TheTripi admin" } };
export const dynamic = "force-dynamic";

export default async function AdminDashboardPage() {
  const session = await getSession();

  const [
    stats,
    trend,
    topPackageRows,
    recentLeads,
    recentActivity,
    blogCount,
    packageCount,
    allPackages,
    myOpenLeads,
    bookingStats,
    revenueTrend,
    bookingCountByStatus,
  ] = await Promise.all([
    getLeadStats(),
    getLeadsTrend(30),
    getTopPackagesByLeads(5),
    getAllLeads(),
    getRecentActivity(8),
    prisma.blog.count(),
    prisma.package.count(),
    getAllPackages(),
    session
      ? prisma.lead.count({ where: { assignedToId: session.userId, status: { in: ["NEW", "CONTACTED"] } } })
      : Promise.resolve(0),
    getBookingStats(),
    getRevenueTrend(30),
    getBookingCountByStatus(),
  ]);

  const packageTitleBySlug = new Map(allPackages.map((p) => [p.slug, p.title]));
  const topPackagesChartData = topPackageRows.map((r) => ({
    label: packageTitleBySlug.get(r.packageSlug) ?? r.packageSlug,
    count: r.count,
  }));

  const statusChartData = [
    { status: "NEW" as const, count: stats.newCount },
    { status: "CONTACTED" as const, count: stats.contacted },
    { status: "CONVERTED" as const, count: stats.converted },
    { status: "LOST" as const, count: stats.lost },
  ];

  const bookingStatusChartData = BOOKING_STATUSES.map((status) => ({
    status,
    count: bookingCountByStatus[status] ?? 0,
  }));

  return (
    <div>
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-navy via-navy to-navy-light px-6 py-7 shadow-sm">
        <div className="pointer-events-none absolute -top-10 -right-10 size-48 rounded-full bg-brand-blue/20 blur-3xl" aria-hidden />
        <div className="pointer-events-none absolute -bottom-16 left-1/3 size-40 rounded-full bg-brand-orange/10 blur-3xl" aria-hidden />
        <div className="relative">
          <h1 className="font-heading text-2xl font-bold text-white">
            Welcome back{session ? `, ${session.name.split(" ")[0]}` : ""}
          </h1>
          <p className="mt-1 text-sm text-white/70">Here&apos;s how your leads and content are doing.</p>
        </div>
      </div>

      <div className="mt-6 grid grid-cols-2 gap-4 lg:grid-cols-5">
        <KpiCard
          label="Total Leads"
          value={stats.total}
          icon={Users}
          iconClassName="bg-brand-blue/10 text-brand-blue-dark"
        />
        <KpiCard
          label="New This Week"
          value={stats.newThisWeek}
          icon={TrendingUp}
          iconClassName="bg-emerald-100 text-emerald-700"
        />
        <KpiCard
          label="Conversion Rate"
          value={`${stats.conversionRate}%`}
          icon={Percent}
          iconClassName="bg-brand-orange/10 text-brand-orange"
        />
        <KpiCard
          label="Blog Posts"
          value={blogCount}
          icon={Newspaper}
          iconClassName="bg-violet-100 text-violet-700"
        />
        <KpiCard
          label="Packages"
          value={packageCount}
          icon={Package}
          iconClassName="bg-slate-100 text-slate-700"
        />
      </div>

      <div className="mt-4 grid grid-cols-2 gap-4 lg:grid-cols-4">
        <KpiCard
          label="Total Revenue"
          value={formatPrice(bookingStats.totalRevenue)}
          icon={Wallet}
          iconClassName="bg-emerald-100 text-emerald-700"
        />
        <KpiCard
          label="Outstanding Dues"
          value={formatPrice(bookingStats.outstandingDues)}
          icon={AlertCircle}
          iconClassName="bg-brand-orange/10 text-brand-orange"
        />
        <KpiCard
          label="Active Bookings"
          value={bookingStats.activeBookings}
          icon={CalendarCheck}
          iconClassName="bg-brand-blue/10 text-brand-blue-dark"
        />
        <KpiCard
          label="Pending Refunds"
          value={bookingStats.pendingRefunds}
          icon={Undo2}
          iconClassName="bg-rose-100 text-rose-700"
        />
      </div>

      {session?.role === "STAFF" && (
        <div className="mt-4 flex items-center gap-3 rounded-2xl border border-brand-blue/30 bg-brand-blue/5 p-4">
          <Clock3 className="size-5 text-brand-blue-dark" />
          <p className="text-sm text-navy">
            You have <span className="font-semibold">{myOpenLeads}</span> open lead{myOpenLeads === 1 ? "" : "s"} assigned to you.{" "}
            <Link href="/admin/leads" className="font-semibold underline">
              View them
            </Link>
          </p>
        </div>
      )}

      <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-3">
        <div className="rounded-2xl border border-border bg-white p-5 shadow-sm lg:col-span-2">
          <h2 className="font-heading text-base font-semibold text-navy">Leads, last 30 days</h2>
          <div className="mt-3">
            <LeadsTrendChart data={trend} />
          </div>
        </div>
        <div className="rounded-2xl border border-border bg-white p-5 shadow-sm">
          <h2 className="font-heading text-base font-semibold text-navy">Leads by status</h2>
          <div className="mt-3">
            <LeadsStatusChart data={statusChartData} />
          </div>
        </div>
      </div>

      <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-3">
        <div className="rounded-2xl border border-border bg-white p-5 shadow-sm lg:col-span-2">
          <h2 className="font-heading text-base font-semibold text-navy">Revenue, last 30 days</h2>
          <div className="mt-3">
            <RevenueTrendChart data={revenueTrend} />
          </div>
        </div>
        <div className="rounded-2xl border border-border bg-white p-5 shadow-sm">
          <h2 className="font-heading text-base font-semibold text-navy">Bookings by status</h2>
          <div className="mt-3">
            <BookingStatusChart data={bookingStatusChartData} />
          </div>
        </div>
      </div>

      <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-3">
        <div className="rounded-2xl border border-border bg-white p-5 shadow-sm">
          <h2 className="font-heading text-base font-semibold text-navy">Top packages by enquiries</h2>
          <div className="mt-3">
            <TopPackagesChart data={topPackagesChartData} />
          </div>
        </div>

        <div className="rounded-2xl border border-border bg-white p-5 shadow-sm lg:col-span-2">
          <div className="flex items-center justify-between">
            <h2 className="font-heading text-base font-semibold text-navy">Recent leads</h2>
            <Link href="/admin/leads" className="flex items-center gap-1 text-xs font-medium text-brand-blue hover:underline">
              View all <ArrowRight className="size-3" />
            </Link>
          </div>
          <div className="mt-3 divide-y divide-border">
            {recentLeads.length === 0 && (
              <p className="py-6 text-center text-sm text-muted-foreground">No leads yet.</p>
            )}
            {recentLeads.slice(0, 6).map((lead) => (
              <Link
                key={lead.id}
                href={`/admin/leads/${lead.id}`}
                className="flex items-center justify-between gap-3 py-2.5 text-sm transition-colors hover:bg-muted/50"
              >
                <div className="min-w-0">
                  <p className="truncate font-medium text-foreground">{lead.name}</p>
                  <p className="truncate text-xs text-muted-foreground">{lead.phone} · {lead.source}</p>
                </div>
                <span className={`shrink-0 rounded-full px-2 py-0.5 text-[11px] font-medium ${LEAD_STATUS_META[lead.status as keyof typeof LEAD_STATUS_META].badgeClass}`}>
                  {LEAD_STATUS_META[lead.status as keyof typeof LEAD_STATUS_META].label}
                </span>
              </Link>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-6 rounded-2xl border border-border bg-white p-5 shadow-sm">
        <h2 className="font-heading text-base font-semibold text-navy">Recent activity</h2>
        <ul className="mt-3 flex flex-col gap-3">
          {recentActivity.length === 0 && <p className="text-sm text-muted-foreground">No activity yet.</p>}
          {recentActivity.map((a) => (
            <li key={a.id} className="flex items-start justify-between gap-3 text-sm">
              <span className="text-foreground/80">{a.detail}</span>
              <span className="shrink-0 text-xs text-muted-foreground">
                {formatDate(a.createdAt.toISOString())}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
