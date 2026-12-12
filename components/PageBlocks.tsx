import Link from "next/link";
import type { ReactNode } from "react";

export function Banner({ title, text }: { title: string; text?: string }) {
  return (
    <section className="banner"><div className="wrap"><h1>{title}</h1>{text && <p>{text}</p>}</div></section>
  );
}

export type CtaButton = {
  href: string;
  label: ReactNode;
  ariaLabel?: string;
  iconOnly?: boolean;
};

export function Cta({ title, buttons }: { title: string; buttons: CtaButton[] }) {
  const mainButtons = buttons.filter((b) => !b.iconOnly);
  const socialButtons = buttons.filter((b) => b.iconOnly);

  return (
    <section className="cta">
      <div className="wrap">
        <h2>{title}</h2>

        <div className="btns home-hero-kit-actions cta-actions">
          {mainButtons.map((b, i) => (
            <Link key={`${b.href}-${i}`} className={`btn ${i === 0 ? "solid" : "ghost"}`} href={b.href}>
              {b.label}
            </Link>
          ))}

          <span className="hero-bubble hero-bubble-lg" aria-hidden="true" />
          <span className="hero-bubble hero-bubble-md" aria-hidden="true" />
          <span className="hero-bubble hero-bubble-sm" aria-hidden="true" />
        </div>

        {socialButtons.length > 0 && (
          <div className="cta-socials-row">
            {socialButtons.map((b, i) => (
              <a
                key={`${b.href}-${i}`}
                className="cta-icon-link"
                href={b.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={b.ariaLabel}
              >
                {b.label}
              </a>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

export function Empty({ title, children }: { title: string; children: ReactNode }) {
  return <div className="card empty"><strong>{title}</strong>{children}</div>;
}