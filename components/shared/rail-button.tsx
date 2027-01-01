"use client";

/** Round prev/next control for horizontal card rails. Hidden on phones, where swiping is natural. */
export function RailButton({
  label,
  onClick,
  children,
}: {
  label: string;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      aria-label={label}
      onClick={onClick}
      className="hidden size-11 items-center justify-center rounded-full border border-border bg-white text-navy transition-colors hover:border-navy hover:bg-navy hover:text-white focus-visible:ring-2 focus-visible:ring-brand-blue focus-visible:outline-none sm:flex"
    >
      {children}
    </button>
  );
}
