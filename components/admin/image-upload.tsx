"use client";

import { useRef, useState } from "react";
import { ImagePlus, Loader2 } from "lucide-react";
import { signImageUpload } from "@/lib/actions/media";
import type { MediaKind } from "@/lib/cloudinary";

const MAX_BYTES = 10 * 1024 * 1024; // Cloudinary free plan: 10 MB per image

/**
 * Uploads photos from the browser straight to Cloudinary and hands back their URLs.
 *
 * - `name`: keeps the uploaded URL in a hidden field of that name (single image).
 * - `target`: writes into an existing field by id instead: replaces an <input>'s value, or
 *   appends one URL per line to a <textarea> (with `multiple`).
 */
export function ImageUpload({
  kind,
  slug,
  name,
  target,
  multiple = false,
  label = multiple ? "Upload photos" : "Upload a photo",
  onUploaded,
}: {
  kind: MediaKind;
  slug?: string;
  name?: string;
  target?: string;
  multiple?: boolean;
  label?: string;
  onUploaded?: (urls: string[]) => void;
}) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [busy, setBusy] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [value, setValue] = useState("");

  async function uploadOne(file: File) {
    if (file.size > MAX_BYTES) throw new Error(`${file.name} is over 10 MB.`);
    const { cloudName, apiKey, params, signature } = await signImageUpload(kind, slug);
    const body = new FormData();
    body.append("file", file);
    body.append("api_key", apiKey);
    body.append("signature", signature);
    for (const [k, v] of Object.entries(params)) body.append(k, v);
    const res = await fetch(`https://api.cloudinary.com/v1_1/${cloudName}/image/upload`, { method: "POST", body });
    const json = (await res.json()) as { secure_url?: string; error?: { message: string } };
    if (!res.ok || !json.secure_url) throw new Error(json.error?.message ?? `Upload failed (HTTP ${res.status}).`);
    return json.secure_url;
  }

  async function handleFiles(files: FileList | null) {
    if (!files?.length) return;
    setError(null);
    const urls: string[] = [];
    try {
      for (const [i, file] of [...files].entries()) {
        setBusy(files.length > 1 ? `Uploading ${i + 1} of ${files.length}…` : "Uploading…");
        urls.push(await uploadOne(file));
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "Upload failed.");
    } finally {
      setBusy(null);
      if (inputRef.current) inputRef.current.value = "";
    }
    if (!urls.length) return;

    if (name) setValue(urls[urls.length - 1]);
    if (target) {
      const field = document.getElementById(target) as HTMLInputElement | HTMLTextAreaElement | null;
      if (field) {
        field.value =
          field instanceof HTMLTextAreaElement && multiple
            ? [field.value.trim(), ...urls].filter(Boolean).join("\n")
            : urls[urls.length - 1];
        field.dispatchEvent(new Event("input", { bubbles: true }));
      }
    }
    onUploaded?.(urls);
  }

  return (
    <div className="flex flex-col gap-1.5">
      <div className="flex flex-wrap items-center gap-3">
        <label className="inline-flex cursor-pointer items-center gap-2 rounded-md border border-input bg-white px-3 py-1.5 text-sm font-medium text-navy shadow-xs hover:bg-muted">
          {busy ? <Loader2 className="size-4 animate-spin" /> : <ImagePlus className="size-4" />}
          {busy ?? label}
          <input
            ref={inputRef}
            type="file"
            accept="image/jpeg,image/png,image/webp,image/avif,image/heic,image/heif"
            multiple={multiple}
            disabled={!!busy}
            onChange={(e) => handleFiles(e.target.files)}
            className="sr-only"
          />
        </label>
        {name && value && (
          // eslint-disable-next-line @next/next/no-img-element -- a small admin preview straight from Cloudinary
          <img src={value.replace("/upload/", "/upload/c_fill,w_112,h_112,f_auto,q_auto/")} alt="Uploaded" className="size-14 rounded-lg object-cover ring-1 ring-border" />
        )}
      </div>
      <p className="text-xs text-muted-foreground">JPG, PNG, WebP, AVIF or iPhone HEIC, up to 10 MB. Stored at up to 2400px.</p>
      {error && <p role="alert" className="text-xs font-medium text-destructive">{error}</p>}
      {name && <input type="hidden" name={name} value={value} />}
    </div>
  );
}
