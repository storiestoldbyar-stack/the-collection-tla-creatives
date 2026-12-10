import NextForm from "./NextForm";

export const metadata = {
  title: "Join the List | The Collection by TLA Creatives",
};

export default function NextPage() {
  return (
    <section className="section">
      <div className="container form-page">
        <h1>The Founding Seats Are Filled</h1>
        <p className="form-page__sub">
          You can still be part of The Collection. Join the list and we&apos;ll reach out
          about regular membership, along with every member event and offer.
        </p>
        <NextForm />
      </div>
    </section>
  );
}
