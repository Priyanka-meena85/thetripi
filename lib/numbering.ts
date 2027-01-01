export function formatSequence(prefix: string, n: number) {
  const year = new Date().getFullYear();
  return `${prefix}-${year}-${String(n).padStart(4, "0")}`;
}

export function yearPrefix(prefix: string) {
  return `${prefix}-${new Date().getFullYear()}-`;
}
