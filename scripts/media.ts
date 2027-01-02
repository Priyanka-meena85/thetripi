/**
 * Manage TheTripi's media on Cloudinary from the terminal. Reads CLOUDINARY_URL from .env.
 *
 *   npm run media -- usage                                  # plan, credits used, storage, bandwidth
 *   npm run media -- list [folder]                          # e.g. list thetripi/trips
 *   npm run media -- upload <file> <folder> [public-id]     # images and videos (by extension)
 *   npm run media -- delete <public-id> [--video]           # also purges the CDN copies
 *
 * Folders: thetripi/hero, thetripi/trips/<trip-slug>, thetripi/destinations/<slug>,
 * thetripi/gallery, thetripi/blog, thetripi/reels.
 */
import { readFileSync } from "node:fs";
import path from "node:path";
import { cloudinaryConfig, signParams } from "../lib/cloudinary";

try {
  process.loadEnvFile(".env");
} catch {
  // variables may come from the shell
}

const VIDEO = /\.(mp4|mov|m4v|webm)$/i;

async function main() {
  const cfg = cloudinaryConfig();
  if (!cfg) throw new Error("CLOUDINARY_URL is not set (put it in .env).");
  const auth = "Basic " + Buffer.from(`${cfg.apiKey}:${cfg.apiSecret}`).toString("base64");
  const admin = async (p: string) => {
    const res = await fetch(`https://api.cloudinary.com/v1_1/${cfg.cloud}${p}`, { headers: { Authorization: auth } });
    const json = await res.json();
    if (!res.ok) throw new Error(json.error?.message ?? `HTTP ${res.status}`);
    return json;
  };
  const signed = async (endpoint: string, params: Record<string, string>, file?: Blob, filename?: string) => {
    const all = { ...params, timestamp: String(Math.floor(Date.now() / 1000)) };
    const body = new FormData();
    for (const [k, v] of Object.entries(all)) body.append(k, v);
    body.append("api_key", cfg.apiKey);
    body.append("signature", signParams(all, cfg.apiSecret));
    if (file) body.append("file", file, filename);
    const res = await fetch(`https://api.cloudinary.com/v1_1/${cfg.cloud}/${endpoint}`, { method: "POST", body });
    const json = await res.json();
    if (!res.ok) throw new Error(json.error?.message ?? `HTTP ${res.status}`);
    return json;
  };

  const [cmd, ...args] = process.argv.slice(2);
  switch (cmd) {
    case "usage": {
      const u = await admin("/usage");
      const mb = (b: number) => `${(b / 1e6).toFixed(1)} MB`;
      console.log(`plan ${u.plan} · credits ${u.credits?.usage ?? 0}/${u.credits?.limit} (${u.credits?.used_percent ?? 0}%) · updated ${u.last_updated}`);
      console.log(`storage ${mb(u.storage?.usage ?? 0)} · bandwidth ${mb(u.bandwidth?.usage ?? 0)} · transformations ${u.transformations?.usage ?? 0} · assets ${u.resources}`);
      break;
    }
    case "list": {
      const prefix = args[0] ?? "thetripi";
      for (const type of ["image", "video"]) {
        const r = await admin(`/resources/${type}/upload?max_results=500&prefix=${encodeURIComponent(prefix)}`);
        for (const a of r.resources) {
          console.log(`${type}\t${a.public_id}.${a.format}\t${a.width}x${a.height}\t${(a.bytes / 1e6).toFixed(2)} MB\t${a.secure_url}`);
        }
      }
      break;
    }
    case "upload": {
      const [file, folder, publicId] = args;
      if (!file || !folder?.startsWith("thetripi")) throw new Error("usage: upload <file> <thetripi/...folder> [public-id]");
      const isVideo = VIDEO.test(file);
      const params: Record<string, string> = { folder, overwrite: "true" };
      if (publicId) params.public_id = publicId;
      // Same rule as admin uploads: nothing over 2400px stored. Videos are kept as sent.
      if (!isVideo) params.transformation = "c_limit,w_2400,h_2400,q_auto:good";
      const r = await signed(`${isVideo ? "video" : "image"}/upload`, params, new Blob([readFileSync(file)]), path.basename(file));
      console.log(`${r.public_id} · ${r.width}x${r.height} · ${(r.bytes / 1e6).toFixed(2)} MB\n${r.secure_url}`);
      break;
    }
    case "delete": {
      const [publicId, flag] = args;
      if (!publicId?.startsWith("thetripi/")) throw new Error("usage: delete <thetripi/... public-id> [--video]");
      const r = await signed(`${flag === "--video" ? "video" : "image"}/destroy`, { public_id: publicId, invalidate: "true" });
      console.log(`${publicId}: ${r.result}`);
      break;
    }
    default:
      console.log("commands: usage | list [folder] | upload <file> <folder> [public-id] | delete <public-id> [--video]");
  }
}

main().catch((err) => {
  console.error(err instanceof Error ? err.message : err);
  process.exit(1);
});
