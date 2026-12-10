export const metadata = {
  title: "Bright Winter by TLA Creatives, Feb 19, 2027",
  description:
    "Five creative teams. Every sense. One night. A team competition at The Local Archive in Fort Wayne on Friday, February 19, 2027.",
};

// Where the three buttons go. Until a form or Eventbrite link exists, each
// button opens an email to the team inbox instead.
const CONTACT_EMAIL = "hello@tlacreatives.com";
const LINKS = {
  registerTeam: "",
  freeAgent: "",
  tickets: "",
};

function mailto(subject) {
  return `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}`;
}

const registerTeamHref = LINKS.registerTeam || mailto("Bright Winter: register a team");
const freeAgentHref = LINKS.freeAgent || mailto("Bright Winter: free agent sign-up");
const ticketsHref = LINKS.tickets || mailto("Bright Winter: tickets");
const sponsorHref = mailto("Bright Winter: sponsor a team");

function CtaButtons() {
  return (
    <div className="bw-ctas">
      <a className="btn btn--gold" href={registerTeamHref}>
        Register a team
      </a>
      <a className="btn btn--outline" href={freeAgentHref}>
        Join as a free agent
      </a>
      <a className="btn btn--outline" href={ticketsHref}>
        Buy tickets
      </a>
    </div>
  );
}

const roles = [
  {
    title: "Director / Story Lead",
    body: "Owns the story and makes sure every sense shows up, including sound and scent.",
  },
  { title: "Culinary Lead", body: "What guests taste." },
  {
    title: "Design Lead",
    body: "Everything visual: the look of the space, set pieces and projection content.",
  },
  {
    title: "Wearables Lead",
    body: "Clothing, wearable pieces, fabric and texture: what guests touch.",
  },
  {
    title: "Performer Lead",
    body: "The live act: magic, juggling, singing, dancing or something we haven't seen yet.",
  },
  { title: "Tech Lead", body: "Lighting, sound and cues on the house system." },
  {
    title: "Copywriter Lead",
    body: "The words: script, narration, menu cards and program copy.",
  },
];

const waysIn = [
  {
    title: "Bring a full team",
    body: "Register all seven named members, one per role.",
  },
  {
    title: "Start a team",
    body: "Register as captain and fill the remaining roles before rosters lock.",
  },
  {
    title: "Join as a free agent",
    body: "Sign up on your own and get drafted onto a team with an open role.",
  },
];

const tickets = [
  {
    tier: "Full Sensory",
    price: "$125",
    seats: "60 seats",
    gets: "Front row along the runway. Taste and touch every team's set.",
    votes: "Votes on the Grand Award",
  },
  {
    tier: "Creative",
    price: "$75",
    seats: "60 seats",
    gets: "See, hear and touch every team's set.",
    votes: "Votes on the Iconic Award",
  },
  {
    tier: "The Gallery",
    price: "$45",
    seats: "80 seats",
    gets: "Clear-view seats for the full show.",
    votes: "Watch it all unfold",
  },
];

const dates = [
  { date: "Fri, Nov 27, 2026", what: "Team registration and early-bird tickets open" },
  { date: "Thu, Dec 31, 2026", what: "Rosters lock. All seven named members registered and paid" },
  { date: "Sat, Jan 2, 2027", what: "Free-agent draft" },
  { date: "Mon, Jan 4, 2027", what: "Theme draw at The Local Archive. Each team draws its iconic color combo" },
  { date: "Mon, Jan 25, 2027", what: "Concept and materials list due" },
  { date: "Mon, Feb 1, 2027", what: "Last day for a substitution" },
  { date: "Mon, Feb 8, 2027", what: "Progress check-in" },
  { date: "Feb 15 to 18, 2027", what: "Tech days: one slot per team to program cues and run the set" },
  { date: "Fri, Feb 19, 2027", what: "Show night" },
];

const rules = [
  "Seven named members per team, one per role. Only named members are credited and share prizes.",
  "Bring as many helpers as you like for builds and changeovers. Every helper signs a waiver.",
  "Everyone competing or helping must be 18 or older.",
  "Each team gets a 12-minute set, with an 8-minute changeover to build in and clear out.",
  "Every team uses the same house kit: an ETC Eos lighting system and 4 projectors. You can bring your own gear if it sets and strikes inside your changeover.",
  "Builds must be portable and fit your team's staging zone.",
  "Flame, haze, liquids, glitter or anything loose on the floor needs written approval at concept review.",
  "Every tasting comes with an allergen card.",
  "Missing a milestone costs your team the build credit tied to it, not your spot.",
  "One substitution per team, from the free-agent pool, until February 1.",
  "Every team strikes its own build after the show.",
];

const faqs = [
  {
    q: "Do I have to know my whole team?",
    a: "No. Start a team and fill it, or sign up as a free agent and we'll draft you onto a team with an open role.",
  },
  {
    q: "Can my team bring extra help?",
    a: "Yes. Bring as many helpers as you need for the build. Only the seven named members are credited and share prizes.",
  },
  {
    q: "What do we get to build with?",
    a: "Build credit from our sponsors, released at milestones, plus the house tech kit: ETC Eos lighting and 4 projectors.",
  },
  {
    q: "What's the difference between ticket tiers?",
    a: "Full Sensory guests sit along the runway, taste and touch every set, and vote on the Grand Award. Creative guests see, hear and touch every set and vote on the Iconic Award. The Gallery has clear-view seats for the whole show. Scent fills the room, so every tier gets that one.",
  },
  {
    q: "Is the entry fee refundable?",
    a: "No. If the show is ever postponed, entry fees and tickets carry over to the new date.",
  },
  {
    q: "How are winners chosen?",
    a: "The Grand Award is 50% Full Sensory votes and 50% a panel of three judges, who score cohesion across the senses, taste, visual design, performance and technical execution. The Iconic Award goes to the team with the most Creative votes.",
  },
  {
    q: "Is there alcohol?",
    a: "Yes, served by a licensed caterer. You must be 21 or older with ID to drink.",
  },
  {
    q: "Is there an age minimum?",
    a: "Yes. You must be 18 or older to compete or help a team.",
  },
  {
    q: "Accessibility and parking?",
    a: `Email us at ${CONTACT_EMAIL} and we'll help you plan your night.`,
  },
];

export default function BrightWinterPage() {
  return (
    <>
      <section className="hero">
        <div className="container">
          <h1>Bright Winter</h1>
          <p className="hero__by">by TLA Creatives</p>
          <p className="hero__tagline">Five teams. Every sense. One night.</p>
          <p className="hero__date">
            Friday, February 19, 2027 · The Local Archive, Fort Wayne
          </p>
          <div className="hero__cta">
            <CtaButtons />
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <p className="label eyebrow" style={{ textAlign: "center" }}>
            The Idea
          </p>
          <div className="lede">
            <p>
              Five creative teams turn a blank room into a full-sensory experience: something
              to see, hear, touch, taste and smell. The audience and a panel of judges vote, and
              the winning team takes home $3,500.
            </p>
            <p>
              This year&apos;s theme is <strong>Iconic Combos</strong>. Some things just go
              better together, like peanut butter and jelly. We know them by heart, and they
              bring comfort and joy every time. They&apos;re iconic because they&apos;re
              together. Each team draws one iconic color combo and builds it into a star, a
              film, a moment, a sound, anything they can make the case is iconic. The most
              iconic entry wins.
            </p>
          </div>
        </div>
      </section>

      <hr className="rule container" />

      <section className="section">
        <div className="container" style={{ textAlign: "center" }}>
          <p className="label eyebrow">How It Works</p>
          <ul className="steps bw-steps">
            <li className="step">
              <h3>Sign Up</h3>
              <p>Register a team of seven, start a team, or join as a free agent.</p>
            </li>
            <li className="step">
              <h3>Draw</h3>
              <p>On January 4, each team draws its iconic color combo at The Local Archive.</p>
            </li>
            <li className="step">
              <h3>Build</h3>
              <p>Six weeks to design the set, the taste, the look, the sound and the act.</p>
            </li>
            <li className="step">
              <h3>Show Night</h3>
              <p>Five 12-minute sets, one room. The audience and the judges vote.</p>
            </li>
          </ul>
        </div>
      </section>

      <hr className="rule container" />

      <section className="section">
        <div className="container">
          <p className="label eyebrow" style={{ textAlign: "center" }}>
            The Seven Roles
          </p>
          <p className="steps-note" style={{ marginBottom: "2rem" }}>
            Every team has seven named members, one per role. Find where you fit.
          </p>
          <ul className="benefits">
            {roles.map((r) => (
              <li className="benefit" key={r.title}>
                <h3>{r.title}</h3>
                <p>{r.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <hr className="rule container" />

      <section className="section" id="compete">
        <div className="container pricing">
          <p className="label eyebrow">Compete</p>
          <p className="pricing__amount">$100 per person</p>
          <p>$700 for a full team of seven. Free agents pay the same $100.</p>

          <p className="founding-benefits-label">Three ways in</p>
          <ul className="benefits">
            {waysIn.map((w) => (
              <li className="benefit" key={w.title}>
                <h3>{w.title}</h3>
                <p>{w.body}</p>
              </li>
            ))}
          </ul>

          <ul className="founding-offer">
            <li>
              Every named member gets a complimentary 1-month trial of The Collection, starting
              the day the team is accepted.
            </li>
            <li>
              One captain signs the captain agreement for the team and is responsible for
              filling all seven roles.
            </li>
            <li>Entry fees are non-refundable.</li>
          </ul>

          <div className="hero__cta">
            <CtaButtons />
          </div>
        </div>
      </section>

      <hr className="rule container" />

      <section className="section">
        <div className="container" style={{ textAlign: "center" }}>
          <p className="label eyebrow">Prizes</p>
          <ul className="benefits bw-prizes">
            <li className="benefit">
              <h3>Grand Award</h3>
              <p className="pricing__amount">$3,500</p>
              <p>
                $500 to each of the seven named members, for the best full-sensory experience.
                Half Full Sensory votes, half a panel of three judges.
              </p>
            </li>
            <li className="benefit">
              <h3>Iconic Award</h3>
              <p className="pricing__amount">$700</p>
              <p>
                $100 to each named member, for the entry that best captures Iconic Combos.
                Voted by Creative ticket holders.
              </p>
            </li>
          </ul>
          <p className="steps-note">One team can take both, or two teams can split the night.</p>
        </div>
      </section>

      <hr className="rule container" />

      <section className="section" id="tickets">
        <div className="container" style={{ textAlign: "center" }}>
          <p className="label eyebrow">Tickets</p>
          <p className="steps-note" style={{ marginBottom: "2rem" }}>
            200 seats, one night. Your tier decides which senses you get and which award you
            vote on.
          </p>
          <ul className="benefits bw-tickets">
            {tickets.map((t) => (
              <li className="benefit" key={t.tier}>
                <h3>{t.tier}</h3>
                <p className="pricing__amount">{t.price}</p>
                <p className="bw-tickets__seats">{t.seats}</p>
                <p>{t.gets}</p>
                <p className="bw-tickets__votes">{t.votes}</p>
              </li>
            ))}
          </ul>
          <div className="hero__cta">
            <a className="btn btn--gold" href={ticketsHref}>
              Buy tickets
            </a>
          </div>
        </div>
      </section>

      <hr className="rule container" />

      <section className="section" id="dates">
        <div className="container">
          <p className="label eyebrow" style={{ textAlign: "center", marginBottom: "2rem" }}>
            Key Dates
          </p>
          <dl className="bw-dates">
            {dates.map((d) => (
              <div className="bw-dates__row" key={d.date}>
                <dt>{d.date}</dt>
                <dd>{d.what}</dd>
              </div>
            ))}
          </dl>
          <p className="steps-note" style={{ marginTop: "1.5rem" }}>
            Every in-person milestone is on a Monday at The Local Archive, so culinary leads can
            be there.
          </p>
        </div>
      </section>

      <hr className="rule container" />

      <section className="section" id="rules">
        <div className="container">
          <p className="label eyebrow" style={{ textAlign: "center", marginBottom: "2rem" }}>
            The Rules
          </p>
          <ul className="bw-rules">
            {rules.map((r) => (
              <li key={r}>{r}</li>
            ))}
          </ul>
        </div>
      </section>

      <hr className="rule container" />

      <section className="section">
        <div className="container" style={{ textAlign: "center" }}>
          <p className="label eyebrow">Sponsor a Team</p>
          <p className="lede">
            Back a team, fund their materials, and see your name on the set and on stage.
          </p>
          <div className="hero__cta">
            <a className="btn btn--outline" href={sponsorHref}>
              Talk to us about sponsoring
            </a>
          </div>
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
          <CtaButtons />
        </div>
      </section>
    </>
  );
}
