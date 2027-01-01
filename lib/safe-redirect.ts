/**
 * Only allow post-login redirects back into the admin area.
 * Rejects absolute URLs, protocol-relative "//evil.com" and backslash tricks ("/\evil.com").
 */
export function safeAdminPath(next: unknown): string {
  if (typeof next !== "string") return "/admin";
  if (!next.startsWith("/admin")) return "/admin";
  if (next.startsWith("//") || next.includes("\\") || /[\r\n]/.test(next)) return "/admin";
  return next;
}
