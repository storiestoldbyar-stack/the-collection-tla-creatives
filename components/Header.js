import Link from "next/link";

export default function Header() {
  return (
    <header className="site-header">
      <div className="site-header__inner">
        <Link href="/" className="site-header__wordmark">
          TLA Creatives
        </Link>
        <nav className="site-header__nav" aria-label="Primary">
          <Link href="/">The Collection</Link>
          <Link href="/waitlist">Join the Waitlist</Link>
        </nav>
      </div>
    </header>
  );
}
