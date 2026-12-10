export const metadata = {
  title: "Privacy Policy | TLA Creatives",
  description:
    "How TLA HQ LLC d/b/a TLA Creatives collects, uses and protects the information you share with us.",
};

const EMAIL = "hello@tlacreatives.com";

export default function PrivacyPage() {
  return (
    <section className="section">
      <div className="container policy">
        <p className="label eyebrow">Effective December 10, 2026</p>
        <h1>Privacy Policy</h1>
        <p className="policy__lede">
          Your information is safe with us. We use it only to run The Collection
          and TLA Creatives, and we never sell it. This page explains, in plain
          language, what we collect and what we do with it.
        </p>

        <h2>Who we are</h2>
        <p>
          This website is run by TLA HQ LLC d/b/a TLA Creatives, 118 W. Columbia
          St., Suite 201, Fort Wayne, IN. It covers The Collection by TLA
          Creatives and tlacreatives.com. When this page says &ldquo;we&rdquo; or
          &ldquo;us,&rdquo; it means TLA HQ.
        </p>

        <h2>What we collect</h2>
        <p>We only collect what you choose to give us through our forms:</p>
        <ul>
          <li>
            <strong>Waitlist, founding seat and application forms:</strong> your
            name, email, phone (if you add it), city and state, discipline,
            portfolio or Instagram link, referral code, how you heard about us,
            and whether you want emails from us.
          </li>
          <li>
            <strong>Inquiry form:</strong> your name, email, phone (if you add
            it), the services you are interested in, your timeline, and your
            message.
          </li>
          <li>
            <strong>Payments:</strong> founding seat holds are processed by
            Stripe. Your card details go straight to Stripe and never touch our
            servers. We only see things like the amount, the date and whether
            the payment went through.
          </li>
        </ul>
        <p>
          Like almost every website, our hosting provider keeps basic technical
          logs (such as IP address and browser type) to keep the site secure and
          working. We do not use advertising trackers, and we do not sell or rent
          your data.
        </p>

        <h2>How we use it</h2>
        <ul>
          <li>To review applications and manage memberships in The Collection.</li>
          <li>To reply to your inquiry and follow up on work you asked about.</li>
          <li>To process founding seat holds, refunds and membership payments.</li>
          <li>
            To send you updates about The Collection, but only if you said yes.
            Reply to any email or write to us and we will take you off the list.
          </li>
        </ul>

        <h2>Who can see it</h2>
        <p>
          Your information is used only by the TLA HQ team. We do not sell it,
          trade it or give it to third parties for their own marketing. We share
          it only with the services that run this website for us, and only as
          much as they need to do that job:
        </p>
        <ul>
          <li><strong>Stripe</strong> processes payments.</li>
          <li><strong>Google</strong> (Google Workspace and Google Sheets) stores form submissions and runs our email inbox.</li>
          <li><strong>Resend</strong> sends confirmation and reply emails.</li>
          <li><strong>Vercel</strong> hosts the website.</li>
        </ul>
        <p>
          We would only share information beyond this if the law requires it.
        </p>

        <h2>How long we keep it</h2>
        <p>
          We keep your information while you are on our waitlist, a member, or
          working with us, and for as long as we need it for records like taxes
          and payments. After that, we delete it.
        </p>

        <h2>Your choices</h2>
        <p>
          You can ask us to show you, correct or delete the information we have
          about you at any time. Email{" "}
          <a href={`mailto:${EMAIL}?subject=${encodeURIComponent("Privacy request")}`}>{EMAIL}</a>{" "}
          and a real person will take care of it. You can also ask us to stop
          emailing you whenever you like.
        </p>

        <h2>Children</h2>
        <p>
          Our forms are meant for adults. We do not knowingly collect information
          from anyone under 18.
        </p>

        <h2>Changes</h2>
        <p>
          If we change this policy, we will update it here and change the date at
          the top of this page.
        </p>

        <h2>Questions</h2>
        <p>
          Email <a href={`mailto:${EMAIL}`}>{EMAIL}</a>. We read every message.
        </p>
      </div>
    </section>
  );
}
