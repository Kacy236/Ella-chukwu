"use client";

import type { CSSProperties, ReactNode } from "react";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Cta } from "@/components/Parts";
import { mediaFeatures, articles } from "@/lib/content";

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

const mediaThemeCards = [
  {
    meta: "OPERATIONS & STRATEGY",
    title: "Why Sustainable Growth Depends on Operating Rhythm",
    summary:
      "Perspectives on moving past founder-led bottlenecks through clear ownership, decision standards, and practical structure.",
  },
  {
    meta: "LIVE EVENTS & VENUES",
    title: "What High-Stakes Production Teaches About Execution",
    summary:
      "Lessons from event consulting and venue management on crowd flow, readiness, vendor alignment, and calm delivery.",
  },
  {
    meta: "SYSTEMS & LEADERSHIP",
    title: "Turning Good Intentions Into Repeatable Workflows",
    summary:
      "How documented processes and clear team handoffs protect quality as organisations grow more complex.",
  },
];

const insightNotes = [
  {
    category: "ESSAY SERIES · 01",
    title: "Structure Before Speed: Scaling Without Breaking the Team",
    excerpt:
      "Why ambitious businesses stall when ambition outpaces clear roles, documented workflows, and operational accountability.",
  },
  {
    category: "ESSAY SERIES · 02",
    title: "The Quiet Discipline Behind Seamless Events & Spaces",
    excerpt:
      "What happens before the doors open—planning, contingency thinking, and ground-level coordination that audiences feel without seeing.",
  },
  {
    category: "ESSAY SERIES · 03",
    title: "Building Systems People Actually Follow",
    excerpt:
      "Practical design principles for standard operating procedures and management routines that fit real human work.",
  },
];

export default function Media() {
  return (
    <>
      <section className="med-hero" aria-labelledby="med-hero-heading">
        <div className="wrap med-hero-grid">
          <div className="med-hero-main">
            <span className="med-hero-kicker">Media &amp; Insights</span>
            <h1 id="med-hero-heading">
              Conversations, perspectives and ideas on <em>building better businesses.</em>
            </h1>
            <p className="med-hero-lead">
              Press features, interviews, podcasts, and written perspectives from
              Ella Chuku on business operations strategy, events and
              entertainment, venue management, and systems development.
            </p>
            <div className="btns med-hero-btns">
              <Link className="btn solid" href="/contact?type=Media">
                Media enquiries
              </Link>
              <a className="btn ghost" href="#features">
                Explore features
              </a>
            </div>
          </div>

          <aside className="med-hero-panel" aria-label="Editorial index">
            <span className="med-hero-panel-kicker">Editorial &amp; Press</span>
            <h2>Voices from practice.</h2>
            <p>
              Insights drawn from 15+ years across A2Z Events, Future Now
              Innovations &amp; Concepts, and operational leadership.
            </p>

            <ul className="med-hero-links">
              <li>
                <a href="#features">
                  <span>01</span>
                  <strong>Media Features</strong>
                  <span aria-hidden="true">→</span>
                </a>
              </li>
              <li>
                <a href="#insights">
                  <span>02</span>
                  <strong>Articles &amp; Insights</strong>
                  <span aria-hidden="true">→</span>
                </a>
              </li>
              <li>
                <Link href="/contact?type=Media">
                  <span>03</span>
                  <strong>Press &amp; Interview Requests</strong>
                  <span aria-hidden="true">→</span>
                </Link>
              </li>
            </ul>
          </aside>
        </div>
      </section>

      <section id="features" className="med-features-band" aria-labelledby="med-features-heading">
        <div className="wrap">
          <div className="med-section-head">
            <div>
              <span className="section-kicker">Press &amp; Appearances</span>
              <h2 id="med-features-heading">Media features</h2>
            </div>
            <p className="med-section-lead">
              {mediaFeatures.length === 0
                ? "Core editorial themes for press and interviews alongside our verified press archive."
                : "Interviews, podcasts, press coverage, and video appearances."}
            </p>
          </div>

          {mediaFeatures.length === 0 ? (
            <div className="med-grid">
              {mediaThemeCards.map((item, idx) => (
                <ScrollRevealItem key={item.title} index={idx} delayMs={90}>
                  <article className="med-card">
                    <span className="med-card-meta">{item.meta}</span>
                    <h3>{item.title}</h3>
                    <p>{item.summary}</p>
                  </article>
                </ScrollRevealItem>
              ))}

              <ScrollRevealItem index={mediaThemeCards.length} delayMs={90}>
                <article className="med-card med-card-archive">
                  <span className="med-card-meta">PRESS ARCHIVE</span>
                  <h3>Verified features &amp; interviews</h3>
                  <div className="role">Pending publication</div>
                  <p>
                    Press mentions, podcast episodes, interviews, and video
                    appearances will be linked here as they are verified.
                  </p>
                </article>
              </ScrollRevealItem>
            </div>
          ) : (
            <div className="cards">
              {mediaFeatures.map((m, idx) => (
                <ScrollRevealItem key={m.href} index={idx} delayMs={90}>
                  <a
                    className="card med-feature-link-card"
                    href={m.href}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <div className="role">
                      {m.platform} · {m.date}
                    </div>
                    <h3>{m.title}</h3>
                  </a>
                </ScrollRevealItem>
              ))}
            </div>
          )}
        </div>
      </section>

      <section id="insights" className="ruled med-insights-band" aria-labelledby="med-insights-heading">
        <div className="wrap">
          <div className="med-section-head">
            <div>
              <span className="section-kicker">Written Perspectives</span>
              <h2 id="med-insights-heading">Articles &amp; insights</h2>
            </div>
            <p className="med-section-lead">
              {articles.length === 0
                ? "Upcoming thought-leadership themes on structure, systems, and execution."
                : "Essays and operational notes on strategy, leadership, and execution."}
            </p>
          </div>

          {articles.length === 0 ? (
            <div className="med-grid">
              {insightNotes.map((note, idx) => (
                <ScrollRevealItem key={note.title} index={idx} delayMs={90}>
                  <article className="med-card med-note-card">
                    <span className="med-card-meta">{note.category}</span>
                    <h3>{note.title}</h3>
                    <p>{note.excerpt}</p>
                  </article>
                </ScrollRevealItem>
              ))}

              <ScrollRevealItem index={insightNotes.length} delayMs={90}>
                <article className="med-card med-card-archive">
                  <span className="med-card-meta">EDITORIAL QUEUE</span>
                  <h3>Full articles coming soon</h3>
                  <div className="role">In preparation</div>
                  <p>
                    Approved long-form articles and practical case breakdowns will
                    be published here as they are released.
                  </p>
                </article>
              </ScrollRevealItem>
            </div>
          ) : (
            <div className="cards">
              {articles.map((a, idx) => (
                <ScrollRevealItem key={a.slug} index={idx} delayMs={90}>
                  <article className="card med-article-card">
                    <div className="role">{a.date}</div>
                    <h3>{a.title}</h3>
                    <p>{a.excerpt}</p>
                  </article>
                </ScrollRevealItem>
              ))}
            </div>
          )}
        </div>
      </section>

      <Cta
        title="For media interviews, speaking opportunities and collaborations, contact Ella."
        buttons={[{ href: "/contact?type=Media", label: "Media enquiries" }]}
      />
    </>
  );
}