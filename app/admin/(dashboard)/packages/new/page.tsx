import type { Metadata } from "next";
import { createPackage } from "@/lib/actions/packages";
import { PackageForm } from "@/components/admin/package-form";


export const metadata: Metadata = { title: "New package" };
export default function NewPackagePage() {
  return (
    <div>
      <h1 className="font-heading text-2xl font-bold text-navy">New package</h1>
      <p className="mt-1 text-sm text-muted-foreground">Add a new trip package to the site.</p>
      <PackageForm action={createPackage} submitLabel="Publish package" />
    </div>
  );
}
