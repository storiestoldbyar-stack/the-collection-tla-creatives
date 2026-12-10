export const metadata = {
  title: "Join the Waitlist — The Collection by TLA Creatives",
};

import WaitlistForm from "./WaitlistForm";

export default function WaitlistPage() {
  return (
    <section className="section">
      <div className="container form-page">
        <h1>Join the Waitlist</h1>
        <p className="form-page__sub">
          Be first to hear about member events, offers and new openings.
        </p>
        <WaitlistForm />
      </div>
    </section>
  );
}
