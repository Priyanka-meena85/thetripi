import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";

export function AdminPagination({
  basePath,
  page,
  pageCount,
  searchParams,
}: {
  basePath: string;
  page: number;
  pageCount: number;
  searchParams?: Record<string, string | undefined>;
}) {
  if (pageCount <= 1) return null;

  const hrefFor = (p: number) => {
    const params = new URLSearchParams();
    for (const [key, value] of Object.entries(searchParams ?? {})) {
      if (value) params.set(key, value);
    }
    params.set("page", String(p));
    return `${basePath}?${params.toString()}`;
  };

  return (
    <div className="flex items-center justify-between border-t border-border px-4 py-3">
      <p className="text-sm text-muted-foreground">
        Page {page} of {pageCount}
      </p>
      <div className="flex items-center gap-2">
        <Link
          href={hrefFor(Math.max(1, page - 1))}
          aria-disabled={page <= 1}
          className={`flex items-center gap-1 rounded-lg border border-border px-3 py-1.5 text-sm font-medium transition-colors ${
            page <= 1 ? "pointer-events-none text-muted-foreground/50" : "text-foreground hover:bg-muted"
          }`}
        >
          <ChevronLeft className="size-4" />
          Prev
        </Link>
        <Link
          href={hrefFor(Math.min(pageCount, page + 1))}
          aria-disabled={page >= pageCount}
          className={`flex items-center gap-1 rounded-lg border border-border px-3 py-1.5 text-sm font-medium transition-colors ${
            page >= pageCount ? "pointer-events-none text-muted-foreground/50" : "text-foreground hover:bg-muted"
          }`}
        >
          Next
          <ChevronRight className="size-4" />
        </Link>
      </div>
    </div>
  );
}
