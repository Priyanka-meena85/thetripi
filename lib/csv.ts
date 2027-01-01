/**
 * Spreadsheet apps execute cells that start with = + - @ (or tab / CR) as formulas,
 * so a lead named `=HYPERLINK("http://evil", "click")` would run when the export is opened.
 * Prefix such text cells with an apostrophe so they stay plain text. Real numbers are left alone.
 */
function neutraliseFormula(value: string | number): string {
  if (typeof value === "number") return String(value);
  const str = String(value ?? "");
  return /^[=+\-@\t\r]/.test(str) ? `'${str}` : str;
}

export function toCsv(rows: Record<string, string | number>[]): string {
  if (rows.length === 0) return "";

  const headers = Object.keys(rows[0]);
  const escape = (value: string | number) => {
    const str = neutraliseFormula(value);
    return /[",\n\r]/.test(str) ? `"${str.replace(/"/g, '""')}"` : str;
  };

  const lines = [
    headers.map(escape).join(","),
    ...rows.map((row) => headers.map((h) => escape(row[h])).join(",")),
  ];

  return lines.join("\n");
}
