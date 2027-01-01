/**
 * Stub payment-link generator. To wire up Razorpay for real:
 * 1. `npm install razorpay`, get key_id/key_secret, set RAZORPAY_KEY_ID and
 *    RAZORPAY_KEY_SECRET in .env.
 * 2. Uncomment the Razorpay call below and remove the stub return.
 */
const RAZORPAY_KEY_ID = process.env.RAZORPAY_KEY_ID ?? "";
const RAZORPAY_KEY_SECRET = process.env.RAZORPAY_KEY_SECRET ?? "";

export async function createPaymentLink({ bookingId, amount }: { bookingId: string; amount: number }) {
  if (!RAZORPAY_KEY_ID || !RAZORPAY_KEY_SECRET) {
    console.log(`[razorpay stub] would create a payment link for booking=${bookingId} amount=${amount}`);
    return { url: `https://stub-razorpay.invalid/pay/${bookingId}`, id: `stub_${bookingId}`, isStub: true };
  }

  // const Razorpay = (await import("razorpay")).default;
  // const instance = new Razorpay({ key_id: RAZORPAY_KEY_ID, key_secret: RAZORPAY_KEY_SECRET });
  // const link = await instance.paymentLink.create({
  //   amount: amount * 100,
  //   currency: "INR",
  //   accept_partial: false,
  //   reference_id: bookingId,
  // });
  // return { url: link.short_url, id: link.id, isStub: false };

  return { url: `https://stub-razorpay.invalid/pay/${bookingId}`, id: `stub_${bookingId}`, isStub: true };
}
