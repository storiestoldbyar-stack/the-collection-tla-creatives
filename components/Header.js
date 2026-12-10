import Image from "next/image";
import Link from "next/link";

export default function Header() {
  return (
    <header className="site-header">
      <div className="site-header__inner">
        <Link href="/" className="site-header__wordmark" aria-label="The Collection by TLA Creatives, home">
          <Image
            src="/brand/the-collection-wordmark-espresso.png"
            alt="The Collection by TLA Creatives"
            width={1598}
            height={275}
            priority
          />
        </Link>
        <nav className="site-header__nav" aria-label="Primary">
          <Link href="/">The Collection</Link>
          <Link href="/waitlist">Join the Waitlist</Link>
        </nav>
      </div>
    </header>
  );
}
