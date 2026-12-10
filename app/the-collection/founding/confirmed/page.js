import { redirect } from "next/navigation";
import { getStripeClient } from "../../../../lib/stripeClient";
import { confirmFoundingPayment } from "../../../../lib/foundingPayment";

export const metadata = {
  title: "Founding Seat Confirmed | The Collection by TLA Creatives",
};

export const dynamic = "force-dynamic";

export default async function FoundingConfirmedPage({ searchParams }) {
  const params = await searchParams;
  const sessionId = params?.session_id;

  if (!sessionId) {
    redirect("/the-collection/founding");
  }

  let session;
  try {
    const stripe = getStripeClient();
    session = await stripe.checkout.sessions.retrieve(sessionId);
  } catch (err) {
    console.error("could not retrieve stripe session", err);
    return (
      <section className="section">
        <div className="container form-page">
          <div className="form-success">
            <h2>We couldn&apos;t confirm that payment.</h2>
            <p>
              If you completed checkout, check your email for a receipt, or reach out and
              we&apos;ll sort it out.
            </p>
          </div>
        </div>
      </section>
    );
  }

  const leadId = session.metadata && session.metadata.leadId;

  if (session.payment_status === "paid" && leadId) {
    try {
      await confirmFoundingPayment(leadId, session.id);
    } catch (err) {
      console.error("failed to confirm founding payment from confirmation page", err);
    }

    return (
      <section className="section">
        <div className="container form-page">
          <div className="form-success">
            <h2>Your founding seat is held.</h2>
            <p>We&apos;ll review your application and email you within 3 business days.</p>
            <p>
              <a href="https://www.instagram.com/tla.creatives/" target="_blank" rel="noreferrer">
                Follow @tla.creatives on Instagram
              </a>
            </p>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="section">
      <div className="container form-page">
        <div className="form-success">
          <h2>We&apos;re confirming your payment.</h2>
          <p>This usually takes just a moment. Refresh this page shortly, or check your email.</p>
        </div>
      </div>
    </section>
  );
}
