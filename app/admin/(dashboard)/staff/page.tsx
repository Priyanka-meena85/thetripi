import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { requireOwner } from "@/lib/session";
import { getAllUsers } from "@/lib/db/users";
import { inviteStaff, removeUser } from "@/lib/actions/users";
import { DeleteButton } from "@/components/admin/delete-button";
import { RoleSelect } from "@/components/admin/role-select";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { formatDate } from "@/lib/utils";

import { SubmitButton } from "@/components/admin/submit-button";

export const metadata: Metadata = { title: "Staff" };
export const dynamic = "force-dynamic";

export default async function StaffPage() {
  const owner = await requireOwner();
  if (!owner) redirect("/admin");

  const users = await getAllUsers();

  return (
    <div>
      <h1 className="font-heading text-2xl font-bold text-navy">Staff</h1>
      <p className="mt-1 text-sm text-muted-foreground">Invite teammates and manage who can access the CRM.</p>

      <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-[340px_1fr]">
        <div className="h-fit rounded-2xl border border-border bg-white p-5 shadow-sm">
          <h2 className="font-heading text-base font-semibold text-navy">Invite staff</h2>
          <form action={inviteStaff} className="mt-4 flex flex-col gap-3">
            <div className="flex flex-col gap-1.5">
              <Label htmlFor="name">Name</Label>
              <Input id="name" name="name" required />
            </div>
            <div className="flex flex-col gap-1.5">
              <Label htmlFor="email">Email</Label>
              <Input id="email" name="email" type="email" required />
            </div>
            <div className="flex flex-col gap-1.5">
              <Label htmlFor="password">Temporary password</Label>
              <Input id="password" name="password" type="text" minLength={4} required />
            </div>
            <div className="flex flex-col gap-1.5">
              <Label htmlFor="phone">Phone (optional)</Label>
              <Input id="phone" name="phone" />
            </div>
            <div className="flex flex-col gap-1.5">
              <Label htmlFor="department">Department (optional)</Label>
              <Input id="department" name="department" placeholder="e.g. Sales, Operations" />
            </div>
            <div className="flex flex-col gap-1.5">
              <Label htmlFor="role">Role</Label>
              <select
                id="role"
                name="role"
                defaultValue="STAFF"
                className="h-9 rounded-md border border-input bg-transparent px-3 text-sm shadow-xs outline-none focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50"
              >
                <option value="STAFF">Staff</option>
                <option value="OWNER">Owner</option>
              </select>
            </div>
            <SubmitButton className="w-fit bg-navy text-white hover:bg-navy-light">
              Add teammate
            </SubmitButton>
          </form>
        </div>

        <div className="overflow-x-auto rounded-2xl border border-border bg-white shadow-sm">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-border bg-muted/50 text-xs uppercase tracking-wide text-muted-foreground">
              <tr>
                <th className="px-4 py-3 font-medium">Name</th>
                <th className="px-4 py-3 font-medium">Email</th>
                <th className="px-4 py-3 font-medium">Department</th>
                <th className="px-4 py-3 font-medium">Joined</th>
                <th className="px-4 py-3 font-medium">Role</th>
                <th className="px-4 py-3 font-medium text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {users.map((u) => (
                <tr key={u.id}>
                  <td className="px-4 py-3 font-medium text-foreground">
                    {u.name}
                    {u.id === owner.userId && (
                      <span className="ml-1.5 rounded-full bg-brand-orange/10 px-1.5 py-0.5 text-[10px] font-semibold text-brand-orange">
                        You
                      </span>
                    )}
                    {u.phone && <p className="text-xs font-normal text-muted-foreground">{u.phone}</p>}
                  </td>
                  <td className="px-4 py-3 text-muted-foreground">{u.email}</td>
                  <td className="px-4 py-3 text-muted-foreground">{u.department ?? "—"}</td>
                  <td className="px-4 py-3 text-muted-foreground">
                    {u.joinedAt ? formatDate(u.joinedAt.toISOString()) : "—"}
                  </td>
                  <td className="px-4 py-3">
                    <RoleSelect userId={u.id} role={u.role} disabled={u.id === owner.userId} />
                  </td>
                  <td className="px-4 py-3 text-right">
                    {u.id !== owner.userId && <DeleteButton action={removeUser.bind(null, u.id)} label="staff member" />}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
