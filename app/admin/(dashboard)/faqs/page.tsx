import type { Metadata } from "next";
import { Trash2, Plus } from "lucide-react";
import { getAllFaqs } from "@/lib/db/faqs";
import { createFaq, updateFaq, deleteFaq } from "@/lib/actions/faqs";
import { HOME_FAQ_QUOTA } from "@/lib/faq-picks";
import { ActionButton } from "@/components/admin/action-button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

import { SubmitButton } from "@/components/admin/submit-button";

export const metadata: Metadata = { title: "FAQs" };
export const dynamic = "force-dynamic";

export default async function FaqsPage() {
  const faqs = await getAllFaqs();
  const topics = [...new Set([...Object.keys(HOME_FAQ_QUOTA), ...faqs.flatMap((f) => (f.category ? [f.category] : []))])];

  return (
    <div>
      <h1 className="font-heading text-2xl font-bold text-navy">FAQs</h1>
      <p className="mt-1 text-sm text-muted-foreground">
        Questions on the public FAQ page, grouped by topic and in order. The homepage shows two each
        from Booking &amp; payment and Cancellation, and one each from What&apos;s included and On the trip.
      </p>

      <form
        action={createFaq}
        className="mt-6 flex max-w-2xl flex-col gap-3 rounded-2xl border border-border bg-white p-5 shadow-sm"
      >
        <div className="flex flex-col gap-1.5">
          <Label htmlFor="question">Question</Label>
          <Input id="question" name="question" required />
        </div>
        <div className="flex flex-col gap-1.5">
          <Label htmlFor="answer">Answer</Label>
          <Textarea id="answer" name="answer" required rows={3} />
        </div>
        <div className="flex flex-col gap-1.5">
          <Label htmlFor="category">Category (optional)</Label>
          <Input id="category" name="category" list="faq-topics" placeholder="Pick or type a topic" />
        </div>
        <SubmitButton size="sm" className="self-start bg-navy text-white hover:bg-navy-light">
          <Plus className="size-3.5" />
          Add FAQ
        </SubmitButton>
      </form>

      <datalist id="faq-topics">
        {topics.map((t) => (
          <option key={t} value={t} />
        ))}
      </datalist>

      <div className="mt-6 flex flex-col gap-3">
        {faqs.length === 0 && <p className="text-sm text-muted-foreground">No FAQs yet.</p>}
        {faqs.map((faq) => (
          <div key={faq.id} className="rounded-2xl border border-border bg-white p-4 shadow-sm">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="font-medium text-navy">{faq.question}</p>
                <p className="mt-1 text-sm text-muted-foreground">{faq.answer}</p>
                {faq.category && (
                  <span className="mt-2 inline-block rounded-full bg-muted px-2 py-0.5 text-xs text-muted-foreground">
                    {faq.category}
                  </span>
                )}
              </div>
              <ActionButton
                action={deleteFaq.bind(null, faq.id)}
                variant="destructive"
                size="sm"
                confirmMessage="Delete this FAQ?"
              >
                <Trash2 className="size-3.5" aria-hidden />
                <span className="sr-only">Delete FAQ</span>
              </ActionButton>
            </div>
            <details className="group mt-3">
              <summary className="w-fit cursor-pointer rounded-lg px-2 py-1 text-xs font-medium text-brand-blue-dark hover:bg-muted">
                Edit
              </summary>
              <form action={updateFaq.bind(null, faq.id)} className="mt-3 flex flex-col gap-3 border-t border-border pt-3">
                <div className="flex flex-col gap-1.5">
                  <Label htmlFor={`question-${faq.id}`}>Question</Label>
                  <Input id={`question-${faq.id}`} name="question" defaultValue={faq.question} required />
                </div>
                <div className="flex flex-col gap-1.5">
                  <Label htmlFor={`answer-${faq.id}`}>Answer</Label>
                  <Textarea id={`answer-${faq.id}`} name="answer" defaultValue={faq.answer} required rows={4} />
                </div>
                <div className="grid gap-3 sm:grid-cols-[1fr_120px]">
                  <div className="flex flex-col gap-1.5">
                    <Label htmlFor={`category-${faq.id}`}>Topic</Label>
                    <Input id={`category-${faq.id}`} name="category" list="faq-topics" defaultValue={faq.category ?? ""} />
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <Label htmlFor={`sortOrder-${faq.id}`}>Order</Label>
                    <Input id={`sortOrder-${faq.id}`} name="sortOrder" type="number" min={0} defaultValue={faq.sortOrder} />
                  </div>
                </div>
                <SubmitButton size="sm" className="self-start bg-navy text-white hover:bg-navy-light">
                  Save changes
                </SubmitButton>
              </form>
            </details>
          </div>
        ))}
      </div>
    </div>
  );
}
