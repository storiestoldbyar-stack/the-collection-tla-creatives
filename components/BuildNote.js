const MAILTO =
  "mailto:hello@tlacreatives.com?subject=" +
  encodeURIComponent("I can make your website better");

export default function BuildNote() {
  return (
    <aside className="build-note" aria-label="About this website">
      <div className="build-note__inner">
        <p className="label build-note__label">A work in progress, built to be outdone</p>
        <p className="build-note__text">
          Is this website not creative enough for you? (It&apos;s not good
          enough for us either.) Email us and tell us how you would do it
          better. We want you on our team.
        </p>
        <a className="btn build-note__btn" href={MAILTO}>
          Email hello@tlacreatives.com
        </a>
      </div>
    </aside>
  );
}
