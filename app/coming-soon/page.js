import Image from "next/image";
import InquiryForm from "./InquiryForm";
import BuildNote from "../../components/BuildNote";

export const metadata = {
  title: "TLA Creatives | Coming Soon",
  description:
    "TLA Creatives is the creative team behind The Local Archive in Fort Wayne, Indiana: brands, websites, photo and video, and live experiences. Our full site is on its way. Tell us what you need and a real person will reply.",
};

const COLLECTION_URL = "https://the-collection-tla-creatives.vercel.app";

export default function ComingSoonPage() {
  return (
    <div className="tla-splash">

      <section className="tla-splash__hero">
        <p className="tla-splash__wordmark">TLA Creatives</p>
        <p className="label tla-splash__eyebrow">Launching December 2026 in Fort Wayne, Indiana</p>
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
          <Image
            className="tla-splash__card-logo"
            src="/brand/the-collection-wordmark-espresso.png"
            alt="The Collection by TLA Creatives"
            width={1598}
            height={275}
          />
          <p>A verified program helping creatives in every discipline be seen and thrive. Founding seats are open now.</p>
          <a className="btn btn--outline" href={COLLECTION_URL}>
            See The Collection
          </a>
        </div>
        <div className="tla-splash__link">
          <Image
            className="tla-splash__card-logo"
            src="/brand/the-local-archive-wordmark-espresso.png"
            alt="The Local Archive"
            width={1489}
            height={400}
          />
          <p>Our creative studio and event space in downtown Fort Wayne.</p>
          <a className="btn btn--outline" href="https://www.thelocalarchive.com">
            Visit thelocalarchive.com
          </a>
        </div>
      </section>

      <section className="tla-splash__family" aria-label="Our brands">
        <p className="label">One creative house</p>
        <ul>
          <li>
            <Image src="/brand/the-local-archive-wordmark-espresso.png" alt="The Local Archive" width={1489} height={400} />
          </li>
          <li>
            <Image src="/brand/cedar-loft-studio-mark-espresso.png" alt="Cedar Loft Studio" width={540} height={364} />
          </li>
          <li>
            <Image className="tla-splash__family-wide" src="/brand/the-collection-wordmark-espresso.png" alt="The Collection by TLA Creatives" width={1598} height={275} />
          </li>
        </ul>
      </section>

      <BuildNote />

      <footer className="tla-splash__footer">
        <p className="tla-splash__closing">
          Credit the makers. Every story matters in the archive.
        </p>
        <p>
          <a href="mailto:hello@tlacreatives.com">hello@tlacreatives.com</a>
          {" | "}
          <a href="https://www.instagram.com/tla.creatives/" target="_blank" rel="noreferrer">
            @tla.creatives
          </a>
        </p>
        <p>TLA Creatives, 118 W. Columbia St., Suite 201, Fort Wayne, IN</p>
        <p>© 2026 TLA HQ LLC d/b/a TLA Creatives.</p>
      </footer>
    </div>
  );
}
