/**
 * Serialise structured data for <script type="application/ld+json">.
 * JSON.stringify does not escape "<", so a title like "</script><script>…" stored in the
 * CMS would close the tag and run as script on every visit. Escape the characters that
 * can break out of a script element (and the JS line separators) as \\u sequences.
 */
export function jsonLd(data: unknown): string {
  return JSON.stringify(data)
    .replace(/</g, "\\u003c")
    .replace(/>/g, "\\u003e")
    .replace(/&/g, "\\u0026")
    .replace(/\u2028/g, "\\u2028")
    .replace(/\u2029/g, "\\u2029");
}
