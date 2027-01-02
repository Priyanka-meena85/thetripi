import { MessageCircle, Phone } from "lucide-react";

/** Indian numbers in any common form ("98…", "098…", "+91 98…") → "9198…" for wa.me / tel:. */
export function intlDigits(phone: string) {
  const d = phone.replace(/\D/g, "");
  if (d.length === 10) return `91${d}`;
  if (d.length === 11 && d.startsWith("0")) return `91${d.slice(1)}`;
  return d;
}

/** The number as a tap-to-call link plus a WhatsApp chat button. */
export function PhoneLinks({ phone, compact = false }: { phone: string; compact?: boolean }) {
  const digits = intlDigits(phone);
  return (
    <span className="inline-flex flex-wrap items-center gap-2">
      <a
        href={`tel:+${digits}`}
        className="inline-flex items-center gap-2 text-foreground/80 hover:text-brand-blue-dark hover:underline"
      >
        {!compact && <Phone className="size-4 text-brand-blue-dark" aria-hidden />}
        {phone}
      </a>
      <a
        href={`https://wa.me/${digits}`}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2 py-0.5 text-xs font-medium text-emerald-700 hover:bg-emerald-100"
      >
        <MessageCircle className="size-3.5" aria-hidden />
        WhatsApp
      </a>
    </span>
  );
}
