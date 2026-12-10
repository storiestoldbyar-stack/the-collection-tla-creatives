import InquiryForm from "./InquiryForm";

export const metadata = {
  title: "TLA Creatives | Coming Soon",
  description:
    "TLA Creatives is the creative team behind The Local Archive in Fort Wayne, Indiana: brands, websites, photo and video, and live experiences. Our full site is on its way. Tell us what you need and a real person will reply.",
};

const COLLECTION_URL = "https://the-collection-tla-creatives.vercel.app";

export default function ComingSoonPage() {
  return (
    <div className="tla-splash">
      <link
        rel="stylesheet"
        href="https://fonts.googleapis.com/css2?family=Gloock&display=swap"
        precedence="default"
      />

      <section className="tla-splash__hero">
        <p className="tla-splash__wordmark">TLA Creatives</p>
        <p className="label tla-splash__eyebrow">Launching December 2026 · Fort Wayne, Indiana</p>
        <h1 className="tla-splash__headline">Something is being made.</h1>
        <p className="tla-splash__intro">
          TLA Creatives is the creative team behind The Local Archive. We make
          brands, websites, photo and video, and live experiences for local
          businesses, artists, and events. Our full site is almost here. Until
          then, tell us what you are dreaming up. A real person reads every
          message.
        </p>
      </section>

      <section className="tla-splash__form">
        <InquiryForm />
      </section>

      <section className="tla-splash__links">
        <div className="tla-splash__link">
          <p className="label">The Collection by TLA Creatives</p>
          <p>A vetted network for working creatives. Founding seats are open now.</p>
          <a className="btn btn--outline" href={COLLECTION_URL}>
            See The Collection
          </a>
        </div>
        <div className="tla-splash__link">
          <p className="label">The Local Archive</p>
          <p>Our creative studio and event space in downtown Fort Wayne.</p>
          <a className="btn btn--outline" href="https://www.thelocalarchive.com">
            Visit thelocalarchive.com
          </a>
        </div>
      </section>

      <footer className="tla-splash__footer">
        <p className="tla-splash__closing">
          Credit the makers. Every story matters in the archive.
        </p>
        <p>
          <a href="mailto:hello@tlacreatives.com">hello@tlacreatives.com</a>
          {" · "}
          <a href="https://instagram.com/tlahq" target="_blank" rel="noreferrer">
            @TLAHQ
          </a>
        </p>
        <p>TLA Creatives · 118 W. Columbia St., Suite 201, Fort Wayne, IN</p>
        <p>© 2026 TLA HQ LLC d/b/a TLA Creatives.</p>
      </footer>
    </div>
  );
}
