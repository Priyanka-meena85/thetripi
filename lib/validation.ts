import { z } from "zod";

function readableError(error: z.ZodError): Error {
  const first = error.issues[0];
  const field = first.path.join(".");
  return new Error(field ? `${field}: ${first.message}` : first.message);
}

/** Parses FormData against a zod schema; throws a readable Error on failure for the error boundary to show. */
export function parseForm<T extends z.ZodType>(schema: T, formData: FormData): z.infer<T> {
  const raw = Object.fromEntries(formData.entries());
  const result = schema.safeParse(raw);
  if (!result.success) throw readableError(result.error);
  return result.data;
}

/** Parses a plain input object against a zod schema; throws a readable Error on failure. */
export function parseInput<T extends z.ZodType>(schema: T, input: unknown): z.infer<T> {
  const result = schema.safeParse(input);
  if (!result.success) throw readableError(result.error);
  return result.data;
}

export const requiredText = (label: string) =>
  z.string().trim().min(1, `${label} is required`);

export const optionalText = () =>
  z
    .string()
    .trim()
    .optional()
    .transform((v) => (v ? v : undefined));

export const emailField = () =>
  z.string().trim().toLowerCase().email("Enter a valid email address");

export const optionalEmailField = () =>
  z
    .string()
    .trim()
    .optional()
    .transform((v) => (v ? v : undefined))
    .refine((v) => !v || z.string().email().safeParse(v).success, "Enter a valid email address");

export const phoneField = (label = "Phone") =>
  z
    .string()
    .trim()
    .min(7, `${label} must be at least 7 digits`)
    .regex(/^[0-9+\-() ]+$/, `${label} can only contain digits and + - ( )`);

export const optionalPhoneField = (label = "Phone") =>
  z
    .string()
    .trim()
    .optional()
    .transform((v) => (v ? v : undefined))
    .refine(
      (v) => !v || /^[0-9+\-() ]{7,}$/.test(v),
      `${label} can only contain digits and + - ( ), at least 7 characters`
    );

export const positiveNumber = (label: string) =>
  z.coerce.number({ message: `${label} must be a number` }).positive(`${label} must be greater than zero`);

export const nonNegativeNumber = (label: string) =>
  z.coerce.number({ message: `${label} must be a number` }).min(0, `${label} cannot be negative`);

/**
 * Narrow an untrusted value (form field or server-action argument) to one of a fixed set.
 * Server-action arguments are client-controlled even when TypeScript types them as a union.
 */
export function oneOf<const T extends readonly string[]>(
  allowed: T,
  value: unknown,
  label: string,
  fallback?: T[number]
): T[number] {
  const v = typeof value === "string" ? value.trim() : value;
  if ((v === "" || v === undefined || v === null) && fallback !== undefined) return fallback;
  if (typeof v === "string" && (allowed as readonly string[]).includes(v)) return v as T[number];
  throw new Error(`${label} must be one of: ${allowed.join(", ")}`);
}

/** Escape text before putting it into email HTML. */
export function escapeHtml(value: unknown): string {
  return String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}
