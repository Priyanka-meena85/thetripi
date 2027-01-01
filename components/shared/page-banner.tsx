export function PageBanner({ eyebrow, title, description }: { eyebrow?: string; title: string; description?: string }) {
  return (
    <div className="bg-navy px-4 py-14 text-center sm:px-6">
      {eyebrow && (
        <p className="text-xs font-semibold tracking-[0.18em] text-brand-blue uppercase">{eyebrow}</p>
      )}
      <h1 className="mt-2 font-heading text-3xl font-bold text-white sm:text-4xl">{title}</h1>
      {description && <p className="mt-2 mx-auto max-w-xl text-sm text-white/70 sm:text-base">{description}</p>}
    </div>
  );
}
