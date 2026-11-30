import { markLeadPaid, markEmailSent } from "./sheetsClient";
import { sendFoundingSeatHeldEmail } from "./email";

/**
 * Marks a founding lead as paid and sends the "seat held" email — safe to
 * call more than once for the same leadId (from both the Stripe webhook and
 * the /founding/confirmed page): only the call that actually transitions the
 * lead to founding_paid sends the email.
 */
export async function confirmFoundingPayment(leadId, stripeSessionId) {
  const result = await markLeadPaid(leadId, stripeSessionId);

  if (result.status === "ok" && result.row) {
    try {
      await sendFoundingSeatHeldEmail(result.row);
      await markEmailSent(leadId);
    } catch (err) {
      console.error("failed to send founding seat held email", err);
    }
  }

  return result;
}
