/**
 * Frequently asked questions, answered only from what the client has sent: the inclusion &
 * exclusion sheets of all seven trips and the Himachal cancellation & terms sheet (2 Jan 2027).
 * Staff can edit or add more in Admin → FAQs; the seed only fills an empty FAQ table.
 */
export type FaqSeed = { question: string; answer: string; category: string };

export const faqs: FaqSeed[] = [
  // Booking & payment
  {
    category: "Booking & payment",
    question: "When do I need to pay the full trip cost?",
    answer:
      "The full trip cost must be paid at least 7 days before the trip begins. Pending payments may lead to the cancellation of your booking.",
  },
  {
    category: "Booking & payment",
    question: "Is GST included in the trip price?",
    answer: "No. 5% GST is charged on the total bill, on top of the trip price.",
  },
  {
    category: "Booking & payment",
    question: "Is the registration amount refundable?",
    answer:
      "No. Registration charges are not refundable and not transferable. Once a registration is booked it cannot be cancelled, transferred or exchanged.",
  },
  {
    category: "Booking & payment",
    question: "Can trip prices change after I see them?",
    answer:
      "Package rates can change without prior notice because of events such as strikes, fairs, festivals, weather, traffic or hotel overbooking. We always try to arrange a suitable alternative.",
  },
  {
    category: "Booking & payment",
    question: "What does room sharing mean for the price?",
    answer:
      "Prices are per person and depend on how many people share a room. For example, Full on Himachal costs ₹12,999 with four sharing, ₹13,699 with three, ₹15,299 with two and ₹20,699 for a single room.",
  },

  // Cancellation
  {
    category: "Cancellation",
    question: "What is the cancellation policy for Himachal trips?",
    answer:
      "The cancellation fee depends on how close to the start date you cancel: 25% of the tour package amount if you cancel 30 days before, 50% if you cancel 15 days before, and 100% if you cancel within 7 days of the start date. Registration charges are not refunded in any case.",
  },
  {
    category: "Cancellation",
    question: "What happens if weather or a government order cancels an activity?",
    answer:
      "We will try our best to arrange another feasible activity, but no refund is given for the cancelled one.",
  },
  {
    category: "Cancellation",
    question: "What happens if there is a lockdown at the destination?",
    answer:
      "You receive a credit shell after IRCTC or airline cancellation charges are deducted. It can be used for any trip within 365 days of issue, for the same number of people.",
  },
  {
    category: "Cancellation",
    question: "What if I miss the departure?",
    answer:
      "Departure times are fixed and we call you twice before departure. Anyone who misses the bus is not eligible for a refund.",
  },

  // What's included
  {
    category: "What's included",
    question: "Where do the trips start from?",
    answer: "All our trips start from Delhi. Transfers are by AC Traveller.",
  },
  {
    category: "What's included",
    question: "Does the AC work in the hills?",
    answer: "No. The vehicle's AC doesn't work on the hills.",
  },
  {
    category: "What's included",
    question: "What is included in the trip price?",
    answer:
      "Transfers from Delhi by AC Traveller, hotel stays, sightseeing, a bonfire and music party, the meals listed for each trip, toll, parking, transport taxes, fuel and driver allowance, and a travel manager from THE TRIPI TRAVELS.",
  },
  {
    category: "What's included",
    question: "What is not included in the trip price?",
    answer:
      "Personal expenses, 5% GST, heater charges, tips, pony rides, entry fees, snow suit rent, adventure activities, a 4×4 vehicle if heavy snow or rain needs one, local autos in heavy traffic, and any cost from natural calamities such as landslides or road blocks. Anything not listed under inclusions is not included.",
  },
  {
    category: "What's included",
    question: "Are meals included?",
    answer:
      "Yes, the breakfasts and dinners listed for each trip are included. Some trips also include a langar meal at Manikaran Sahib Gurudwara or the Golden Temple. Each trip page lists its meals.",
  },
  {
    category: "What's included",
    question: "Are rafting and other upgrades available?",
    answer:
      "Some trips offer optional upgrades at an extra per-person price, such as river rafting, a honeymoon inclusion, an Urbania or luxury bus, or a special category hotel. The trip page lists them.",
  },

  // On the trip
  {
    category: "On the trip",
    question: "What time is hotel check-in?",
    answer: "Standard check-in is at 11 AM. Early check-in depends on availability.",
  },
  {
    category: "On the trip",
    question: "Who looks after the group during the trip?",
    answer:
      "Every trip includes a travel manager from THE TRIPI TRAVELS, and a trip captain travels with the group.",
  },
  {
    category: "On the trip",
    question: "What happens if the vehicle breaks down?",
    answer:
      "Travellers wait for the repair or for another option arranged by the company. If a 4×4 pickup is needed because of heavy snow or a road jam, the traveller pays the extra cost.",
  },
  {
    category: "On the trip",
    question: "Can I drink or smoke in the vehicle?",
    answer:
      "No. Drinking and smoking are not allowed in the vehicle. The trip captain can end the trip on the spot for anyone who misbehaves.",
  },
  {
    category: "On the trip",
    question: "Who is responsible for my luggage?",
    answer: "You are. Please look after your luggage and belongings; the company is not accountable for missing items.",
  },
  {
    category: "On the trip",
    question: "Will my photos be used for promotion?",
    answer:
      "THE TRIPI TRAVELS LLP may take photographs on the trip for promotional use. If you prefer not to appear, tell the tour leader or the company at the start of the trip.",
  },
];
