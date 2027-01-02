/** Cancellation policy and terms, word for word from the client's sheets. */
export type TermsSet = { title: string; cancellation: string[]; terms: string[] };

export const TERMS: Record<string, TermsSet> = {
  himachal: {
    title: "Himachal tours",
    cancellation: [
      "Registration Charges are not refundable and transferable.",
      "If cancellations are made within 7 days before the start date of the trip, 100% of tour package amount will be charged as cancellation fees.",
      "If cancel 15 days before the start date of the trip, 50% of tour package amount will be charged as cancellation fees.",
      "If cancel 30 days before the start date of the trip, 25% of tour package amount will be charged as cancellation fees.",
      "In case of unforeseen weather conditions or government restrictions, certain activities may be cancelled and in such cases, we will try our best to provide an alternate feasible activity. However no refund will be provided for the same. In case of Lockdown in destination place, credit shell will be released, you can use it in future bookings, after deduction of IRCTC/Airline Cancellation Charges.",
      "In case of Credit shell issue, which can be used further in Any trip within 365 days of issue for same number of persons."
    ],
    terms: [
      "Full Payment of the trip cost must be made before 7 days of trip begins. Pending Payments may eventually lead to the Cancellation of the trip.",
      "Standard check in time 11 AM so early check in subject to availability. Your cooperation will be appreciable.",
      "Transportation shall be provided as per the itinerary and will not be at disposal ( AC will not work on hills ).",
      "Package rates are subject to change without prior notice, Force Majeure events, strikes, fairs, festivals, weather conditions, traffic problems, overbooking of hotels / flights, cancellation / rerouting of flights, closure of / entry restrictions at a place of visit, etc. While we will do our best to make suitable alternate arrangements, we would not be held liable for any refunds/compensation claims arising out of this.",
      "Bookings cancelled even after the acceptance of the payment without assigning any reason, In this case the company shall refund the money to the guest.",
      "Dismiss any guest from the tour for misbehaviour especially if it affects the group and Physical or verbal assault to The Captain, without any refunds.",
      "Change hotel and/tour programme due to unavoidable circumstances.",
      "Registration once booked cannot be cancelled, transferred and exchanged. Travellers have to wait for repair if in case breakdown the vehicle. Travellers are sole responsible for any mishappening, theft, loss, injuries, illegal activities such as carry banned drugs, unlawful activities during the tour.",
      "No act of misconduct or indiscipline shall be tolerated on the tours. We are a travel company and we aspire to bring to you a hassle free and memorable experience.",
      "In case of breakdown of the vehicle,travellers have to wait for repair or other alternate option arranged by the company., If in case 4*4 pickup vehicle require due to heavy snow or road jam, client should pay extra.",
      "Travellers must take care of their luggage & belongings. The management shall not be accountable for missing items along with the tour.",
      "Our time of departure is fixed must depart by the stated time & keep their status updated with the trip captain(s). Anyone missing the bus shall not be eligible for any refunds. We shall call you twice before the schedule departure.",
      "Travellers can not drink or smoke in the vehicle during the trip. Any kind of misbehavior that happened during the trip, the Trip Captain has the whole and sole responsibility to cancel your trip on the same point.",
      "Virtual Travel Manager will be appointed.",
      "THE TRIPI TRAVELS LLP reserves the right to take photographs of participants of a tour with their concerns that may be used for promotional purposes. Participants who would prefer their image not to be used, must identify themselves to the tour leader/company at the commencement of a trip.",
      "Company has rights to terminate any person during trip due to misconduct / anti social activities / breaching of rules - laws / illegal activities / disrespectful to any person, in this case we will refund amount of the remaining trip."
    ],
  },
};
