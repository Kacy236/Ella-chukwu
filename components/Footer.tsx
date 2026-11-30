import Link from "next/link";
import { nav, site } from "@/lib/content";

const contactDetails = [
  {
    label: "Phone",
    value: "+234 803 816 6660",
    href: "tel:+2348038166660",
    external: false,
  },
  {
    label: "Email",
    value: "ellastics@gmail.com ",
    href: "mailto:ellastics@gmail.com ",
    external: false,
  },
  {
    label: "Website",
    value: "ellachuku.com",
    href: "https://ellachuku.com",
    external: true,
  },
];

const followLinks = [
  {
    platform: "LinkedIn",
    handle: "Ella Chuku",
    href: "https://www.linkedin.com/in/ellachuku/",
  },
  {
    platform: "Instagram",
    handle: "@ellachuku_",
    href: "https://www.instagram.com/ellachuku_/",
  },
  {
    platform: "Facebook",
    handle: "Ella Chuku",
    href: null,
  },
];

export default function Footer() {
  return (
    <footer className="site-footer ftr-v4">
      <div className="wrap ftr-v4-grid">
        <div className="ftr-v4-brand">
          <Link className="logo" href="/">
            {site.name}
          </Link>
          <p className="ftr-v4-philosophy">
            Build with structure. Lead with strategy. Grow with systems.
          </p>
          <p className="ftr-v4-titles">{site.titles.join(" · ")}</p>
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
          <h4>Contact</h4>
          <ul className="ftr-v4-list">
            {contactDetails.map((item) => (
              <li key={item.label}>
                <span>{item.label}</span>
                {item.external ? (
                  <a href={item.href} target="_blank" rel="noopener noreferrer">
                    {item.value}
                  </a>
                ) : (
                  <a href={item.href}>{item.value}</a>
                )}
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4>Follow Ella Chuku</h4>
          <ul className="ftr-v4-list">
            {followLinks.map((item) => (
              <li key={item.platform}>
                <span>{item.platform}</span>
                {item.href ? (
                  <a href={item.href} target="_blank" rel="noopener noreferrer">
                    {item.handle}
                  </a>
                ) : (
                  <span className="ftr-v4-text">{item.handle}</span>
                )}
              </li>
            ))}
          </ul>
        </div>

        <div className="copy ftr-v4-copy">
          © {new Date().getFullYear()} {site.name}. All rights reserved.
        </div>
      </div>
    </footer>
  );
}