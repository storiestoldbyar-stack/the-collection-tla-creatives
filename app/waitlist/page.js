export const metadata = {
  title: "Join the Waitlist | The Collection by TLA Creatives",
};

import WaitlistForm from "./WaitlistForm";

export default function WaitlistPage() {
  return (
    <section className="section">
      <div className="container form-page">
        <h1>Join the Waitlist</h1>
        <p className="form-page__sub">
          Be first to hear when applications open on November 27.
        </p>
        <WaitlistForm />
      </div>
    </section>
  );
}
