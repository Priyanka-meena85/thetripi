import type { Metadata } from "next";
import { Trash2 } from "lucide-react";
import { prisma } from "@/lib/db";
import { deleteNewsletterSubscriber } from "@/lib/actions/newsletter";
import { ActionButton } from "@/components/admin/action-button";
import { formatDate } from "@/lib/utils";


export const metadata: Metadata = { title: "Newsletter" };
export const dynamic = "force-dynamic";

export default async function NewsletterPage() {
  const subscribers = await prisma.newsletterSubscriber.findMany({ orderBy: { createdAt: "desc" } });

  return (
    <div>
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-heading text-2xl font-bold text-navy">Newsletter subscribers</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            {subscribers.length} subscriber{subscribers.length === 1 ? "" : "s"} captured from the site footer
          </p>
        </div>
      </div>

      <div className="mt-5 overflow-x-auto rounded-2xl border border-border bg-white shadow-sm">
        <table className="w-full text-sm">
          <thead className="bg-muted/50 text-left text-xs uppercase text-muted-foreground">
            <tr>
              <th className="px-4 py-3 font-medium">Email</th>
              <th className="px-4 py-3 font-medium">Subscribed</th>
              <th className="px-4 py-3 font-medium"></th>
            </tr>
          </thead>
          <tbody>
            {subscribers.length === 0 && (
              <tr>
                <td colSpan={3} className="px-4 py-6 text-center text-muted-foreground">
                  No subscribers yet.
                </td>
              </tr>
            )}
            {subscribers.map((sub) => (
              <tr key={sub.id} className="border-t border-border">
                <td className="px-4 py-3">{sub.email}</td>
                <td className="px-4 py-3 text-muted-foreground">{formatDate(sub.createdAt.toISOString())}</td>
                <td className="px-4 py-3 text-right">
                  <ActionButton
                    action={deleteNewsletterSubscriber.bind(null, sub.id)}
                    variant="destructive"
                    confirmMessage="Remove this subscriber?"
                  >
                    <Trash2 className="size-3.5" />
                  </ActionButton>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
