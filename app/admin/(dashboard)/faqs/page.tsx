import { Trash2, Plus } from "lucide-react";
import { getAllFaqs } from "@/lib/db/faqs";
import { createFaq, updateFaqSortOrder, deleteFaq } from "@/lib/actions/faqs";
import { ActionButton } from "@/components/admin/action-button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";

export const dynamic = "force-dynamic";

export default async function FaqsPage() {
  const faqs = await getAllFaqs();

  return (
    <div>
      <h1 className="font-heading text-2xl font-bold text-navy">FAQs</h1>
      <p className="mt-1 text-sm text-muted-foreground">
        Questions shown on the homepage and the public FAQ page, in sort-order.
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
          <Input id="category" name="category" placeholder="Booking, Payment, Visa..." />
        </div>
        <Button type="submit" size="sm" className="self-start bg-navy text-white hover:bg-navy-light">
          <Plus className="size-3.5" />
          Add FAQ
        </Button>
      </form>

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
                <Trash2 className="size-3.5" />
              </ActionButton>
            </div>
            <form action={updateFaqSortOrder.bind(null, faq.id)} className="mt-3 flex items-center gap-2">
              <Label htmlFor={`sortOrder-${faq.id}`} className="text-xs text-muted-foreground">
                Sort order
              </Label>
              <Input
                id={`sortOrder-${faq.id}`}
                name="sortOrder"
                type="number"
                defaultValue={faq.sortOrder}
                className="h-8 w-20 text-xs"
              />
              <Button type="submit" size="sm" variant="outline">
                Save
              </Button>
            </form>
          </div>
        ))}
      </div>
    </div>
  );
}
