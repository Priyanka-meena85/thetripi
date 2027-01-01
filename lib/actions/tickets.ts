"use server";

import { z } from "zod";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/db";
import { logActivity } from "@/lib/db/activity";
import { getSession, requireStaff } from "@/lib/session";
import { formatSequence, yearPrefix } from "@/lib/numbering";
import type { TicketStatus } from "@/lib/tickets";
import { parseForm, requiredText, optionalText } from "@/lib/validation";
import { TICKET_PRIORITIES, TICKET_STATUSES } from "@/lib/tickets";
import { oneOf } from "@/lib/validation";

function revalidateTicketPaths(id?: string) {
  revalidatePath("/admin");
  revalidatePath("/admin/tickets");
  if (id) revalidatePath(`/admin/tickets/${id}`);
}

const createTicketSchema = z.object({
  subject: requiredText("Subject"),
  description: requiredText("Description"),
  customerId: optionalText(),
  priority: optionalText(),
});

export async function createTicket(formData: FormData) {
  await requireStaff();
  const session = await getSession();
  const data = parseForm(createTicketSchema, formData);
  const subject = data.subject;
  const description = data.description;
  const customerId = data.customerId ?? null;
  const priority = oneOf(TICKET_PRIORITIES, data.priority, "Priority", "NORMAL");

  const count = await prisma.supportTicket.count({ where: { ticketNumber: { startsWith: yearPrefix("TKT") } } });
  const ticketNumber = formatSequence("TKT", count + 1);

  const ticket = await prisma.supportTicket.create({
    data: { ticketNumber, subject, description, customerId, priority },
  });

  await logActivity({
    userId: session?.userId,
    action: "ticket.created",
    detail: `${session?.name ?? "Someone"} opened ticket ${ticket.ticketNumber}: ${subject}`,
  });

  revalidateTicketPaths();
  redirect(`/admin/tickets/${ticket.id}`);
}

export async function changeTicketStatus(id: string, status: TicketStatus) {
  await requireStaff();
  status = oneOf(TICKET_STATUSES, status, "Status");
  const session = await getSession();
  const ticket = await prisma.supportTicket.update({ where: { id }, data: { status } });

  await logActivity({
    userId: session?.userId,
    action: "ticket.status_changed",
    detail: `${session?.name ?? "Someone"} marked ${ticket.ticketNumber} as ${status.toLowerCase().replace("_", " ")}`,
  });

  revalidateTicketPaths(id);
}

export async function assignTicket(id: string, assignedToId: string | null) {
  await requireStaff();
  const session = await getSession();
  const ticket = await prisma.supportTicket.update({ where: { id }, data: { assignedToId } });

  let detail = `${session?.name ?? "Someone"} unassigned ${ticket.ticketNumber}`;
  if (assignedToId) {
    const assignee = await prisma.user.findUnique({ where: { id: assignedToId } });
    detail = `${session?.name ?? "Someone"} assigned ${ticket.ticketNumber} to ${assignee?.name ?? "a teammate"}`;
  }

  await logActivity({ userId: session?.userId, action: "ticket.assigned", detail });
  revalidateTicketPaths(id);
}

export async function addTicketReply(id: string, formData: FormData) {
  await requireStaff();
  const session = await getSession();
  const text = String(formData.get("text") ?? "").trim();
  if (!text) return;

  await prisma.ticketReply.create({ data: { ticketId: id, text, authorId: session?.userId ?? null } });
  revalidateTicketPaths(id);
}
