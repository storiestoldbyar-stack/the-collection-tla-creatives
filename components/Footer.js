import BuildNote from "./BuildNote";

export default function Footer() {
  return (
    <footer className="site-footer">
      <BuildNote />
      <div className="container">
        <p>TLA Creatives at The Local Archive, 118 W. Columbia St., Suite 201, Fort Wayne, IN</p>
        <p>
          Instagram{" "}
          <a href="https://www.instagram.com/tla.creatives/" target="_blank" rel="noreferrer">
            @tla.creatives
          </a>
        </p>
        <p>© 2026 TLA HQ LLC d/b/a TLA Creatives.</p>
        <p className="footer-links">
          <a href="/privacy">Privacy Policy</a>
        </p>
      </div>
    </footer>
  );
}
