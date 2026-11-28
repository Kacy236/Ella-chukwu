"use client";

import type { CSSProperties, ReactNode } from "react";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Cta } from "@/components/Parts";
import { services } from "@/lib/content";

interface ScrollRevealItemProps {
  children: ReactNode;
  className?: string;
  index?: number;
  delayMs?: number;
  threshold?: number;
}

function ScrollRevealItem({
  children,
  className = "",
  index = 0,
  delayMs = 90,
  threshold = 0.14,
}: ScrollRevealItemProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [revealed, setRevealed] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || revealed) return;

    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReducedMotion) {
      const timer = window.setTimeout(() => {
        setRevealed(true);
      }, 0);
      return () => window.clearTimeout(timer);
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry?.isIntersecting) return;
        setRevealed(true);
        observer.disconnect();
      },
      { threshold, rootMargin: "0px 0px -24px 0px" }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [revealed, threshold]);

  const style = {
    "--stagger-i": index,
    "--stagger-step": `${delayMs}ms`,
  } as CSSProperties;

  return (
    <div
      ref={ref}
      style={style}
      className={`reveal-stagger ${revealed ? "is-revealed" : ""} ${className}`.trim()}
    >
      {children}
    </div>
  );
}

const disciplineExtras: Record<
  string,
  {
    tag: string;
    detail: string;
    deliverables: string[];
  }
> = {
  "Business Operations Strategy": {
    tag: "STRUCTURE & SCALE",
    detail:
      "Designed for founders, executive teams, and growing enterprises ready to replace bottlenecks and ad-hoc routines with clear operating rhythm, decision ownership, and measurable accountability.",
    deliverables: [
      "Operational audits",
      "Role & ownership clarity",
      "Operating rhythm",
      "Scale readiness",
    ],
  },
  "Events & Entertainment Consulting": {
    tag: "LIVE PRODUCTION",
    detail:
      "End-to-end strategic and ground-level coordination for high-visibility events and entertainment ventures—aligning creative direction, run-of-show precision, vendor management, and seamless delivery.",
    deliverables: [
      "Production planning",
      "Vendor & timeline control",
      "Run-of-show discipline",
      "Stakeholder alignment",
    ],
  },
  "Venue Management": {
    tag: "SPACES & HOSPITALITY",
    detail:
      "Practical oversight for venues and gathering spaces where guest experience, safety, flow, and day-to-day readiness must hold steady under real crowd and operational demand.",
    deliverables: [
      "Floor & guest flow",
      "Service standards",
      "Staff coordination",
      "Venue readiness",
    ],
  },
  "Systems Development": {
    tag: "WORKFLOWS & SOPs",
    detail:
      "Turning recurring tasks into documented standard operating procedures, clear handoffs, and practical management workflows so teams execute consistently without constant founder intervention.",
    deliverables: [
      "Standard operating procedures",
      "Process mapping",
      "Team handoffs",
      "Performance visibility",
    ],
  },
};

const engagementSteps = [
  {
    step: "01",
    title: "Diagnose & Align",
    text: "We map where friction, ambiguity, or execution gaps exist across operations, events, or venues—anchoring priorities to commercial goals.",
  },
  {
    step: "02",
    title: "Build the Framework",
    text: "We put practical structures, workflows, roles, and execution plans in place so teams have clear standards rather than guesswork.",
  },
  {
    step: "03",
    title: "Execute & Sustain",
    text: "We support disciplined rollout and clear handover so your team can sustain momentum long after the initial engagement.",
  },
];

export default function Expertise() {
  return (
    <>
      <section className="exp-hero" aria-labelledby="exp-hero-heading">
        <div className="wrap exp-hero-grid">
          <div className="exp-hero-main">
            <span className="exp-hero-kicker">Expertise</span>
            <h1 id="exp-hero-heading">
              Strategic thinking. Stronger systems. <em>Better execution.</em>
            </h1>
            <p className="exp-hero-lead">
              Hands-on operational leadership across business strategy, events
              and entertainment, venue management, and systems development—built
              to turn complex ideas into disciplined, repeatable realities.
            </p>

            <div className="exp-hero-actions">
              <Link className="btn solid" href="/contact">
                Discuss an engagement
              </Link>
              <a className="btn ghost" href="#disciplines">
                Explore capabilities
              </a>
            </div>
          </div>

          <aside className="exp-hero-panel" aria-label="Core practice areas">
            <div className="exp-hero-panel-top">
              <span className="exp-hero-panel-label">Four Core Disciplines</span>
              <span className="exp-hero-panel-years">15+ YRS</span>
            </div>

            <ul className="exp-hero-index">
              {services.map((s, idx) => (
                <li key={s.title}>
                  <a className="exp-hero-index-link" href={`#discipline-${idx + 1}`}>
                    <span className="exp-hero-index-num">0{idx + 1}</span>
                    <span className="exp-hero-index-title">{s.title}</span>
                    <span className="exp-hero-index-arrow" aria-hidden="true">
                      →
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </aside>
        </div>
      </section>

      <section className="exp-intro-band" aria-labelledby="exp-overview-heading">
        <div className="wrap exp-intro-grid">
          <div>
            <span className="section-kicker">Core Disciplines</span>
            <h2 id="exp-overview-heading">
              Built to bring order to ambitious work.
            </h2>
          </div>
          <div className="exp-intro-copy">
            <p>
              Across fifteen-plus years of hands-on leadership, Ella Chuku helps
              organisations turn complex plans into structured, repeatable
              operations—whether scaling a business, producing high-stakes
              events, managing active venues, or building internal systems.
            </p>
            <ul className="exp-jump-list" aria-label="Jump to discipline">
              {services.map((s, idx) => (
                <li key={s.title}>
                  <a className="exp-jump-link" href={`#discipline-${idx + 1}`}>
                    <span>0{idx + 1}</span>
                    <span>{s.title}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section
        id="disciplines"
        className="exp-list-band ruled"
        aria-label="Services and capabilities"
      >
        <div className="wrap">
          <div className="exp-list">
            {services.map((s, idx) => {
              const extra = disciplineExtras[s.title] ?? {
                tag: "ADVISORY & EXECUTION",
                detail:
                  "Tailored strategic and operational support built around clear accountability, practical systems, and reliable execution.",
                deliverables: [
                  "Operational clarity",
                  "Structured workflows",
                  "Execution support",
                ],
              };

              return (
                <ScrollRevealItem key={s.title} index={idx} delayMs={90}>
                  <article
                    id={`discipline-${idx + 1}`}
                    className="exp-row"
                  >
                    <div className="exp-row-meta">
                      <span className="exp-num">0{idx + 1}</span>
                      <span className="exp-tag">{extra.tag}</span>
                    </div>

                    <div className="exp-row-title">
                      <h2>{s.title}</h2>
                    </div>

                    <div className="exp-row-body">
                      <p className="exp-summary">{s.text}</p>
                      <p className="exp-detail">{extra.detail}</p>

                      <ul className="chips exp-chips" aria-label={`${s.title} focus areas`}>
                        {extra.deliverables.map((item) => (
                          <li key={item}>{item}</li>
                        ))}
                      </ul>

                      <div className="exp-row-actions">
                        <Link
                          className="btn ghost-dark"
                          href={`/contact?service=${encodeURIComponent(s.title)}`}
                        >
                          Enquire about {s.title}
                        </Link>
                      </div>
                    </div>
                  </article>
                </ScrollRevealItem>
              );
            })}
          </div>
        </div>
      </section>

      <section className="exp-process-band ruled" aria-labelledby="exp-process-heading">
        <div className="wrap">
          <div className="exp-process-head">
            <div>
              <span className="section-kicker">How We Work</span>
              <h2 id="exp-process-heading">From vision to disciplined execution.</h2>
            </div>
            <p className="exp-process-lead">
              Every engagement is practical, collaborative, and focused on
              systems your team can actually run day to day.
            </p>
          </div>

          <div className="exp-process-grid">
            {engagementSteps.map((item, idx) => (
              <ScrollRevealItem key={item.step} index={idx} delayMs={90}>
                <article className="exp-step-card">
                  <span className="exp-step-num">{item.step}</span>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </article>
              </ScrollRevealItem>
            ))}
          </div>
        </div>
      </section>

      <Cta
        title="Discuss your business needs with Ella."
        buttons={[{ href: "/contact", label: "Make an enquiry" }]}
      />
    </>
  );
}