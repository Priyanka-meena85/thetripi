-- Clearer wording for the Himachal cancellation answer (same facts, from the client's terms).
-- Only touches the row if nobody has edited it in the admin since it was seeded.
UPDATE "Faq"
SET "answer" = 'The cancellation fee depends on how close to the start date you cancel: 25% of the tour package amount if you cancel 30 days before, 50% if you cancel 15 days before, and 100% if you cancel within 7 days of the start date. Registration charges are not refunded in any case.'
WHERE "question" = 'What is the cancellation policy for Himachal trips?'
  AND "answer" = 'If you cancel 30 days before the start date, 25% of the tour package amount is charged as a cancellation fee. 15 days before, it is 50%. Within 7 days of the start date, it is 100%. Registration charges are never refunded.';
