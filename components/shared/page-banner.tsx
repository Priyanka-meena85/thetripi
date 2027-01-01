export function PageBanner({ eyebrow, title, description }: { eyebrow?: string; title: string; description?: string }) {
  return (
    <div className="relative overflow-hidden bg-gradient-to-br from-navy via-navy to-brand-blue-dark px-4 py-14 text-center sm:py-16 sm:px-6">
      <div
        aria-hidden
        className="pointer-events-none absolute -top-16 -left-16 size-64 rounded-full bg-brand-blue/20 blur-3xl"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -right-12 -bottom-20 size-72 rounded-full bg-brand-orange/20 blur-3xl"
      />
      <div className="relative">
        {eyebrow && (
          <p className="text-xs font-semibold tracking-[0.18em] text-brand-blue uppercase">{eyebrow}</p>
        )}
        <h1 className="mt-2 font-heading text-3xl font-bold text-white sm:text-4xl">{title}</h1>
        {description && <p className="mx-auto mt-2 max-w-xl text-sm text-white/70 sm:text-base">{description}</p>}
      </div>
    </div>
  );
}
