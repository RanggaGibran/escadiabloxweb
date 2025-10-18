import Link from "next/link";

export function NavBar() {
  return (
    <nav className="navbar">
      <div className="navbar-brand">
        <span className="brand-icon">⚡</span>
        <span className="brand-name">Escadia</span>
        <span className="brand-divider">•</span>
        <span className="brand-subtitle">Economy Console</span>
      </div>
      <div className="navbar-actions">
        <Link className="nav-link" href="/api/status">
          <span className="link-icon">✓</span>
          <span>API Status</span>
        </Link>
      </div>
    </nav>
  );
}
