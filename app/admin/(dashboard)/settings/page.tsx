import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { getSettings } from "@/lib/db/settings";
import { updateSettings } from "@/lib/actions/settings";
import { requireOwner } from "@/lib/session";
import { SITE } from "@/lib/constants";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

import { SubmitButton } from "@/components/admin/submit-button";

export const metadata: Metadata = { title: "Settings" };
export const dynamic = "force-dynamic";

export default async function SettingsPage() {
  const owner = await requireOwner();
  if (!owner) redirect("/admin");

  const settings = await getSettings();

  return (
    <div>
      <h1 className="font-heading text-2xl font-bold text-navy">Business settings</h1>
      <p className="mt-1 text-sm text-muted-foreground">
        Contact details shown on the public site. Leave a field blank to fall back to the default.
      </p>

      <form action={updateSettings} className="mt-6 flex max-w-lg flex-col gap-4">
        <div className="flex flex-col gap-1.5">
          <Label htmlFor="siteName">Site name</Label>
          <Input id="siteName" name="siteName" defaultValue={settings?.siteName ?? SITE.name} />
        </div>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div className="flex flex-col gap-1.5">
            <Label htmlFor="phone">Phone</Label>
            <Input id="phone" name="phone" defaultValue={settings?.phone || SITE.phoneDisplay || undefined} />
          </div>
          <div className="flex flex-col gap-1.5">
            <Label htmlFor="whatsapp">WhatsApp number (digits only)</Label>
            <Input id="whatsapp" name="whatsapp" defaultValue={settings?.whatsapp || SITE.whatsapp || undefined} />
          </div>
        </div>
        <div className="flex flex-col gap-1.5">
          <Label htmlFor="email">Email</Label>
          <Input id="email" name="email" type="email" defaultValue={settings?.email || SITE.email || undefined} />
        </div>
        <div className="flex flex-col gap-1.5">
          <Label htmlFor="address">Address</Label>
          <Textarea id="address" name="address" rows={2} defaultValue={settings?.address || SITE.address || undefined} />
        </div>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div className="flex flex-col gap-1.5">
            <Label htmlFor="instagram">Instagram URL</Label>
            <Input id="instagram" name="instagram" defaultValue={settings?.instagram || SITE.instagram || undefined} />
          </div>
          <div className="flex flex-col gap-1.5">
            <Label htmlFor="facebook">Facebook URL</Label>
            <Input id="facebook" name="facebook" defaultValue={settings?.facebook || SITE.facebook || undefined} />
          </div>
        </div>
        <div className="flex flex-col gap-1.5">
          <Label htmlFor="mapEmbedUrl">Google Maps embed URL</Label>
          <Input id="mapEmbedUrl" name="mapEmbedUrl" defaultValue={settings?.mapEmbedUrl || SITE.mapEmbedSrc || undefined} />
        </div>
        <div className="mt-2">
          <SubmitButton className="bg-navy text-white hover:bg-navy-light">
            Save settings
          </SubmitButton>
        </div>
      </form>
    </div>
  );
}
