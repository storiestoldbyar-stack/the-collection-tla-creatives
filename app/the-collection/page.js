import Image from "next/image";
import {
  FoundingStatusProvider,
  FoundingCTA,
  FoundingCounter,
} from "../../components/FoundingStatus";

const disciplines = [
  "Photo",
  "Video",
  "Styling",
  "Hair & Makeup",
  "Copy",
  "Design",
  "Modeling",
  "Performance",
  "Music",
  "& More",
];

const benefits = [
  {
    title: "Public directory",
    body: "Listed in our public member directory, alongside our partner businesses, where brands find and hire you.",
  },
  {
    title: "Paid activations",
    body: "Paid brand activations at your market rate, with your name on the work.",
  },
  {
    title: "Studio rate",
    body: "Member studio rate of $75/hour at The Local Archive, with included studio time.",
  },
  {
    title: "Sound & lights",
    body: "One free sound and lights day per membership year.",
  },
  {
    title: "Full-space rental",
    body: "One full-space rental per year at 50% off, plus first access to full-space rentals.",
  },
  {
    title: "Member Nights",
    body: "Starting at The Local Archive and rotating to partner venues.",
  },
  {
    title: "Partner discounts",
    body: "Discounts from the partner businesses listed in our directory.",
  },
  {
    title: "Creative Awards vote",
    body: "Members make up the academy of voters for our annual Creative Awards.",
  },
  {
    title: "Price locked in",
    body: "Your member price stays locked for as long as your membership stays active.",
    foundingOnly: true,
  },
  {
    title: "A real voice",
    body: "A real voice in The Collection's creative direction as one of the first 12.",
    foundingOnly: true,
  },
];

const faqs = [
  {
    q: "Is it open?",
    a: "Yes. Applications are open now. Founding seats are limited to 12, so apply soon if you want one.",
  },
  {
    q: "Do I have to be in Fort Wayne?",
    a: "We're starting in Fort Wayne. Chapters in other cities are coming, so join the waitlist and tell us your city.",
  },
  {
    q: "Is joining the waitlist a commitment?",
    a: "No. It's free, and you'll get the application link and the launch offer first.",
  },
  {
    q: "How are members chosen?",
    a: "Every application is reviewed by our team. We're looking for working creatives with a body of work.",
  },
];

const spaceInUse = [
  {
    src: "/photos/event-night.jpg",
    width: 800,
    height: 532,
    caption: "Live shows",
    alt: "A performer at the mic under colored lights and a disco ball, with a crowd and a photographer at an event night at The Local Archive",
  },
  {
    src: "/photos/event-chef-plating.jpg",
    width: 532,
    height: 800,
    caption: "Chef dinners",
    alt: "A chef plating salads in The Local Archive kitchen",
  },
  {
    src: "/photos/event-shared-table.jpg",
    width: 1600,
    height: 1066,
    caption: "Shared tables",
    alt: "Hands reaching across a wooden table of burgers and fries during a shared meal",
  },
  {
    src: "/photos/event-lounge-guests.jpg",
    width: 600,
    height: 800,
    caption: "Gatherings",
    alt: "Guests talking in The Local Archive lounge around a yellow couch",
  },
];

export default function HomePage() {
  return (
    <FoundingStatusProvider>
      <section className="hero">
        <div className="container">
          <h1 className="hero__logo">
            <Image
              src="/brand/the-collection-wordmark-espresso.png"
              alt="The Collection by TLA Creatives"
              width={1598}
              height={275}
              priority
            />
          </h1>
          <p className="hero__tagline">Credit the makers. Every story matters in the archive.</p>
          <p className="hero__date">Applications are open now.</p>
          <div className="hero__cta">
            <FoundingCTA className="btn btn--gold" />
          </div>
        </div>
      </section>

      <section className="section section--tight">
        <div className="container">
          <figure className="feature-photo">
            <Image
              src="/photos/local-archive-spiral-staircase.jpg"
              alt="The open floor at The Local Archive in downtown Fort Wayne, with its rust-colored spiral staircase"
              width={2400}
              height={1602}
              sizes="(max-width: 1100px) 100vw, 1100px"
            />
          </figure>

          <ul className="photo-row" aria-label="How creatives use The Local Archive">
            {spaceInUse.map((photo) => (
              <li key={photo.src}>
                <figure>
                  <Image
                    src={photo.src}
                    alt={photo.alt}
                    width={photo.width}
                    height={photo.height}
                    sizes="(max-width: 700px) 50vw, 270px"
                  />
                  <figcaption>{photo.caption}</figcaption>
                </figure>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <p className="label eyebrow" style={{ textAlign: "center" }}>
            What It Is
          </p>
          <div className="lede">
            <p>
              The Collection is a vetted network of working creatives in Fort Wayne. Brands hire
              members through TLA Creatives, members are credited by name, and they are paid at
              their full professional rate.
            </p>
            <p>
              It&apos;s not a platform you scroll; it&apos;s a standard you meet. Every member
              is reviewed before they&apos;re listed, and every brand engagement runs through
              TLA Creatives so the work, the credit, and the pay all stay where they belong.
            </p>
          </div>
        </div>
      </section>

      <hr className="rule container" />

      <section className="section">
        <div className="container" style={{ textAlign: "center" }}>
          <p className="label eyebrow">Who It&apos;s For</p>
          <h2 style={{ fontSize: "1.4rem" }}>Seasoned creatives, every discipline</h2>
          <p className="lede">
            The Collection is built for working creatives with a body of work, not beginners
            riding a trend. If you show up, deliver, and already treat your craft like a
            profession, this is for you.
          </p>
          <ul className="disciplines">
            {disciplines.map((d) => (
              <li key={d}>{d}</li>
            ))}
          </ul>
        </div>
      </section>

      <hr className="rule container" />

      <section className="section">
        <div className="container">
          <p className="label eyebrow" style={{ textAlign: "center" }}>
            Member Benefits
          </p>
          <ul className="benefits">
            {benefits.map((b) => (
              <li className="benefit" key={b.title}>
                {b.foundingOnly && <p className="benefit__tag">Founding members only</p>}
                <h3>{b.title}</h3>
                <p>{b.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <hr className="rule container" />

      <section className="section">
        <div className="container pricing">
          <p className="label eyebrow">Founding Members</p>
          <p className="pricing__amount">$500 for the first year</p>
          <p>Regular price $600. Founding members save $100.</p>

          <ul className="founding-offer">
            <li>12 founding seats only.</li>
            <li>
              A $50 down payment holds your seat. The remaining $450 is due January 1, or opt
              into a monthly payment plan we'll set up with you directly.
            </li>
            <li>
              Every applicant is still reviewed. If we don't approve you, your $50 is refunded
              in full.
            </li>
          </ul>

          <FoundingCounter />

          <div className="hero__cta">
            <FoundingCTA className="btn btn--gold" />
          </div>

          <p className="founding-regular-note">
            Regular membership: $600 a year, or $50 a month on an annual commitment.
          </p>
        </div>
      </section>

      <hr className="rule container" />

      <section className="section">
        <div className="container" style={{ textAlign: "center" }}>
          <p className="label eyebrow">How It Works</p>
          <ul className="steps">
            <li className="step">
              <h3>Apply</h3>
              <p>Submit your application and body of work for review.</p>
            </li>
            <li className="step">
              <h3>Get Approved</h3>
              <p>Our team reviews every application for craft and consistency.</p>
            </li>
            <li className="step">
              <h3>Join</h3>
              <p>Sign the member agreement and you&apos;re listed in our public member directory.</p>
            </li>
          </ul>
          <p className="steps-note">
            Every member signs our member agreement, including an NDA and an ethics clause.
          </p>
        </div>
      </section>

      <hr className="rule container" />

      <section className="section">
        <div className="container">
          <p className="label eyebrow" style={{ textAlign: "center", marginBottom: "2rem" }}>
            Frequently Asked Questions
          </p>
          <div className="faq">
            {faqs.map((item) => (
              <details key={item.q}>
                <summary>{item.q}</summary>
                <p className="faq__answer">{item.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="section closing">
        <div className="container">
          <h2>Every story matters.</h2>
          <FoundingCTA className="btn btn--gold" />
        </div>
      </section>
    </FoundingStatusProvider>
  );
}
