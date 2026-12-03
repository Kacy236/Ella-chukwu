import Link from "next/link";
import type { ReactNode } from "react";

export function Banner({ title, text }: { title: string; text?: string }) {
  return (
    <section className="banner"><div className="wrap"><h1>{title}</h1>{text && <p>{text}</p>}</div></section>
  );
}

export function Cta({ title, buttons }: { title: string; buttons: { href: string; label: string }[] }) {
  return (
    <section className="cta">
      <div className="wrap">
        <h2>{title}</h2>
        <div className="btns home-hero-kit-actions cta-actions">
          {buttons.map((b, i) => (
            <Link key={b.href + b.label} className={`btn ${i === 0 ? "solid" : "ghost"}`} href={b.href}>
              {b.label}
            </Link>
          ))}

          <span className="hero-bubble hero-bubble-lg" aria-hidden="true" />
          <span className="hero-bubble hero-bubble-md" aria-hidden="true" />
          <span className="hero-bubble hero-bubble-sm" aria-hidden="true" />
        </div>
      </div>
    </section>
  );
}

export function Empty({ title, children }: { title: string; children: ReactNode }) {
  return <div className="card empty"><strong>{title}</strong>{children}</div>;
}