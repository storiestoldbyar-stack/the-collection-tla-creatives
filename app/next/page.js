import NextForm from "./NextForm";

export const metadata = {
  title: "Join the List — The Collection by TLA Creatives",
};

export default function NextPage() {
  return (
    <section className="section">
      <div className="container form-page">
        <h1>You Just Missed The Founding Seats</h1>
        <p className="form-page__sub">
          Join the list and you&apos;ll hear first when spots open, along with every member
          event and offer.
        </p>
        <NextForm />
      </div>
    </section>
  );
}
