import { prisma } from "@/lib/db";
import { paginationArgs, pageCount, type PageResult } from "@/lib/pagination";

const include = {
  booking: { select: { id: true, bookingNumber: true, customer: { select: { name: true } } } },
  recordedBy: { select: { name: true } },
} as const;

export async function getPaymentsPage(page: number): Promise<
  PageResult<Awaited<ReturnType<typeof prisma.payment.findMany<{ include: typeof include }>>>[number]> & {
    totalReconciled: number;
  }
> {
  const [items, total, reconciled] = await Promise.all([
    prisma.payment.findMany({
      orderBy: { createdAt: "desc" },
      include,
      ...paginationArgs(page),
    }),
    prisma.payment.count(),
    prisma.payment.aggregate({ where: { status: "SUCCESS" }, _sum: { amount: true } }),
  ]);
  return {
    items,
    total,
    page,
    pageSize: paginationArgs(page).take,
    pageCount: pageCount(total),
    totalReconciled: reconciled._sum.amount ?? 0,
  };
}
