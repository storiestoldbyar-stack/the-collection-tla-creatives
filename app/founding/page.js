import { redirect } from "next/navigation";
import { getSeats } from "../../lib/sheetsClient";
import FoundingForm from "./FoundingForm";

export const metadata = {
  title: "Claim a Founding Seat | The Collection by TLA Creatives",
};

export const dynamic = "force-dynamic";

export default async function FoundingPage() {
  let isFull = false;
  try {
    const seats = await getSeats();
    isFull = !!seats.isFull;
  } catch {
    // If we can't reach the sheet, let the applicant through — the API
    // route will re-check seats before anything is charged.
  }

  if (isFull) {
    redirect("/next");
  }

  return (
    <section className="section">
      <div className="container form-page">
        <h1>Claim a Founding Seat</h1>
        <p className="form-page__sub">
          $50 holds your seat. Every application goes through the same verification, and your
          $50 is refunded in full if we can&apos;t verify you this round.
        </p>
        <FoundingForm />
      </div>
    </section>
  );
}
