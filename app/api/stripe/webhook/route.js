import { NextResponse } from "next/server";
import { getStripeClient } from "../../../../lib/stripeClient";
import { confirmFoundingPayment } from "../../../../lib/foundingPayment";

export const runtime = "nodejs";

export async function POST(request) {
  const signature = request.headers.get("stripe-signature");
  const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET;

  if (!signature || !webhookSecret) {
    return NextResponse.json({ error: "Webhook not configured." }, { status: 400 });
  }

  const rawBody = await request.text();

  let event;
  try {
    const stripe = getStripeClient();
    event = stripe.webhooks.constructEvent(rawBody, signature, webhookSecret);
  } catch (err) {
    console.error("stripe webhook signature verification failed", err);
    return NextResponse.json({ error: "Invalid signature." }, { status: 400 });
  }

  if (
    event.type === "checkout.session.completed" ||
    event.type === "checkout.session.async_payment_succeeded"
  ) {
    const session = event.data.object;
    const leadId = session.metadata && session.metadata.leadId;

    if (leadId && session.payment_status === "paid") {
      try {
        await confirmFoundingPayment(leadId, session.id);
      } catch (err) {
        console.error("failed to confirm founding payment from webhook", err);
      }
    }
  }

  return NextResponse.json({ received: true });
}
