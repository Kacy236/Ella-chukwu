import Link from "next/link";
import { nav, site } from "@/lib/content";

export default function Footer() {
  return (
    <footer className="site-footer ftr-clean">
      <div className="wrap ftr-clean-grid">
        <div>
          <Link className="logo" href="/">
            {site.name}
          </Link>
          <p className="ftr-clean-titles">{site.titles.join(" · ")}</p>
        </div>

        <div>
          <h4>Quick links</h4>
          <ul>
            {nav.slice(1).map((n) => (
              <li key={n.href}>
                <Link href={n.href}>{n.label}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4>Connect</h4>
          <ul>
            {site.email && (
              <li>
                <a href={`mailto:${site.email}`}>{site.email}</a>
              </li>
            )}
            {site.socials.map((s) => (
              <li key={s.href}>
                <a href={s.href} target="_blank" rel="noopener noreferrer">
                  {s.label}
                </a>
              </li>
            ))}
            {!site.email && site.socials.length === 0 && (
              <li className="ftr-clean-muted">
                <Link href="/contact">Contact page</Link>
              </li>
            )}
          </ul>
        </div>

        <div className="copy ftr-clean-copy">
          © {new Date().getFullYear()} {site.name}. All rights reserved.
        </div>
      </div>
    </footer>
  );
}