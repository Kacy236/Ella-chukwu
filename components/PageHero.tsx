import type { ReactNode } from "react";

interface PageHeroProps {
  id: string;
  kicker: string;
  title: ReactNode;
  lead: ReactNode;
  actions?: ReactNode;
  aside?: ReactNode;
  asideLabel?: string;
  tone?: "forest" | "ink" | "light";
}

export default function PageHero({
  id,
  kicker,
  title,
  lead,
  actions,
  aside,
  asideLabel,
  tone = "forest",
}: PageHeroProps) {
  const headingId = `${id}-heading`;

  return (
    <section className={`pg-hero pg-hero--${tone}`} aria-labelledby={headingId}>
      <div className={`wrap pg-hero-grid${aside ? "" : " pg-hero-grid--single"}`}>
        <div className="pg-hero-copy">
          <span className="pg-hero-kicker">{kicker}</span>
          <h1 id={headingId}>{title}</h1>
          <p className="pg-hero-lead">{lead}</p>
          {actions && <div className="btns pg-hero-actions">{actions}</div>}
        </div>
        {aside && (
          <aside className="pg-hero-aside" aria-label={asideLabel}>
            {aside}
          </aside>
        )}
      </div>
    </section>
  );
}