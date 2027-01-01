export type Faq = { question: string; answer: string; category?: string };

export const faqs: Faq[] = [
  {
    question: "How do I book a trip?",
    answer:
      "Pick a package or tell us your dates and budget via the Customise Trip form. A trip expert confirms availability over WhatsApp or call and shares the payment link — no need to create an account to get a quote.",
    category: "Booking",
  },
  {
    question: "Is there a trip captain on every group trip?",
    answer:
      "Yes, every group departure travels with a dedicated trip captain who handles permits, check-ins and local coordination throughout.",
    category: "Booking",
  },
  {
    question: "What is your cancellation policy?",
    answer:
      "Cancellations made 30+ days before departure get a full refund minus a small processing fee. See our Cancellation & Refund policy for the exact slab-wise breakdown.",
    category: "Payment",
  },
  {
    question: "Do you offer EMI or partial payment?",
    answer:
      "Yes — a 20% deposit confirms your seat, with the balance due before departure. No-cost EMI is being added in an upcoming update.",
    category: "Payment",
  },
  {
    question: "Do you help with visas?",
    answer:
      "For all our international packages, we provide a document checklist, an expert review of your application, and status tracking until your visa is stamped.",
    category: "Visa",
  },
  {
    question: "Can I customise a package instead of joining a group departure?",
    answer:
      "Absolutely — use the Customise Trip form to tell us your destination, dates, group size and budget, and we'll build a private itinerary around it.",
    category: "Customisation",
  },
  {
    question: "Is it safe to travel solo on your group trips?",
    answer:
      "Most of our group departures are solo-traveller friendly with shared accommodation options, and our 4.9-rated trip captains are experienced with mixed groups.",
    category: "Safety",
  },
  {
    question: "How do I reach you during the trip?",
    answer:
      "Every traveller gets a dedicated WhatsApp group with the trip captain and our 24×7 support line for the full duration of the trip.",
    category: "Support",
  },
];
