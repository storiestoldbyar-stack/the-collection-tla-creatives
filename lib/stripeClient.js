import Stripe from "stripe";

const FOUNDING_SEAT_PRICE_CENTS = 5000; // $50 seat-hold

let stripeInstance = null;

function getStripe() {
  if (!process.env.STRIPE_SECRET_KEY) {
    throw new Error(
      "STRIPE_SECRET_KEY is not set. Add it to your environment to accept founding seat payments."
    );
  }
  if (!stripeInstance) {
    stripeInstance = new Stripe(process.env.STRIPE_SECRET_KEY);
  }
  return stripeInstance;
}

function getSiteUrl() {
  return (process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000").replace(/\/$/, "");
}

export async function createFoundingCheckoutSession({ leadId, email, firstName, lastName }) {
  const stripe = getStripe();
  const siteUrl = getSiteUrl();

  return stripe.checkout.sessions.create({
    mode: "payment",
    customer_email: email,
    line_items: [
      {
        quantity: 1,
        price_data: {
          currency: "usd",
          unit_amount: FOUNDING_SEAT_PRICE_CENTS,
          product_data: {
            name: "The Collection: Founding Seat Hold",
            description: `$50 holds a founding seat for ${firstName} ${lastName}. The $450 balance is arranged separately after approval.`,
          },
        },
      },
    ],
    metadata: { leadId },
    success_url: `${siteUrl}/the-collection/founding/confirmed?session_id={CHECKOUT_SESSION_ID}`,
    cancel_url: `${siteUrl}/the-collection/founding?canceled=1`,
  });
}

export function getStripeClient() {
  return getStripe();
}
