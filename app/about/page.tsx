"use client";

import type { CSSProperties, ReactNode } from "react";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Cta } from "@/components/Parts";
import { site, organisations } from "@/lib/content";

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

const longVersionChapters = [
  {
    number: "01",
    tag: "STRATEGY",
    heading: "Structure before scale.",
    paragraphs: [
      "Ella Chuku has spent over fifteen years working inside operational environments where ideas only succeed if the systems behind them hold. Rather than treating growth as noise or urgency, her approach starts with clear workflows, defined accountability, and repeatable standards.",
      "Across consulting engagements and enterprise teams, she helps organisations replace ad-hoc habits with operating structures that can carry real volume without breaking down.",
    ],
    ctaLabel: "Explore expertise",
    ctaHref: "/services",
  },
  {
    number: "02",
    tag: "PRODUCTION",
    heading: "Events & entertainment done properly.",
    paragraphs: [
      "Through A2Z Events (All To Zilch Events), Ella leads event and entertainment consultancy where creative ambition meets strict logistical discipline. High-visibility productions demand calm coordination across vendors, timelines, talent, and live environments.",
      "Every engagement is built around precision on the ground so audiences experience seamless delivery while organisers stay in control.",
    ],
    ctaLabel: "Book or inquire",
    ctaHref: "/contact",
  },
  {
    number: "03",
    tag: "VENUES",
    heading: "Managing spaces that people gather in.",
    paragraphs: [
      "Venue management requires an eye for both atmosphere and order. From spatial flow and guest readiness to operational oversight, Ella brings practical structure to high-activity environments.",
      "The goal is always consistent: spaces that run smoothly under pressure and leave a lasting impression long after doors close.",
    ],
    ctaLabel: "Work with Ella",
    ctaHref: "/contact",
  },
  {
    number: "04",
    tag: "SYSTEMS",
    heading: "Practical systems for everyday growth.",
    paragraphs: [
      "Good intentions rarely survive without the right tools and processes behind them. As a Systems Development Specialist, Ella focuses on aligning people, processes, and operational systems so teams can execute with less friction.",
      "When internal operations are clearly mapped and measurable, founders and leaders gain the visibility needed to make sharper decisions.",
    ],
    ctaLabel: "View services",
    ctaHref: "/services",
  },
  {
    number: "05",
    tag: "ENTERPRISE",
    heading: "Building through Future Now Innovations & Concepts.",
    paragraphs: [
      "As Managing Partner at Future Now Innovations & Concepts, Ella partners on initiatives that bridge strategic thinking, structured execution, and forward-looking enterprise development.",
      "Her work focuses on turning promising concepts into disciplined, durable ventures with clear commercial and operational footing.",
    ],
    ctaLabel: "See organisations",
    ctaHref: "#organisations",
  },
  {
    number: "06",
    tag: "VOICE",
    heading: "Speaking, advisory & lasting standards.",
    paragraphs: [
      "Beyond hands-on consultancy, Ella shares grounded lessons on business structure, operational leadership, events, and disciplined execution with founders, teams, and audiences.",
      "Every conversation is aimed at moving from inspiration to practical action that holds up in the real world.",
    ],
    ctaLabel: "Invite Ella to speak",
    ctaHref: "/speaking#book",
  },
];

const bioHighlights = [
  {
    dt: "Experience",
    dd: "15+ years across operations, events & systems",
  },
  {
    dt: "Principal Consultant",
    dd: "A2Z Events (All To Zilch Events)",
  },
  {
    dt: "Managing Partner",
    dd: "Future Now Innovations & Concepts",
  },
];

const careerMilestones = [
  {
    period: "Foundation",
    role: "Early Operational & Ground Execution",
    organisation: "Operations, Events & Coordination",
    milestone:
      "Built foundational discipline managing live environments, vendor timelines, client expectations, and day-to-day operational details under real-world pressure.",
  },
  {
    period: "Expansion",
    role: "Events, Entertainment & Venue Leadership",
    organisation: "A2Z Events (All To Zilch Events)",
    milestone:
      "Scaled event and entertainment consultancy alongside venue oversight, unifying creative production with structured planning, crowd readiness, and accountable delivery.",
  },
  {
    period: "Systems",
    role: "Systems Development & Process Architecture",
    organisation: "Business Operations & Advisory",
    milestone:
      "Helped growing teams replace ad-hoc workflows with clear operating procedures, defined roles, and repeatable systems that support sustainable expansion.",
  },
  {
    period: "Present",
    role: "Principal Consultant & Managing Partner",
    organisation: "A2Z Events & Future Now Innovations & Concepts",
    milestone:
      "Leads operational strategy, venture execution, and speaking engagements—guiding organisations to turn ambition into structured, measurable outcomes.",
  },
];

const philosophyPillars = [
  {
    num: "01",
    title: "Business structure",
    text: "Growth without structure creates strain. Clear roles, decision lines, and operating rhythms give teams the stability to scale without losing control.",
  },
  {
    num: "02",
    title: "Operational discipline",
    text: "Excellence lives in preparation and follow-through—clear checklists, realistic timelines, and calm problem-solving when live conditions shift.",
  },
  {
    num: "03",
    title: "Service & people",
    text: "Systems only work when people understand them and feel supported. Strong leadership sets clear standards while equipping teams to own their craft.",
  },
  {
    num: "04",
    title: "Decisive execution",
    text: "Ideas only create value once they ship and hold up in practice. Every plan is tied to clear milestones, accountability, and tangible results.",
  },
];

export default function About() {
  return (
    <>
      <section className="about-hero">
        <div className="wrap about-hero-inner">
          <span className="about-hero-kicker">About</span>
          <h1>
            The Story of <em>Ella</em>
          </h1>
          <p className="about-hero-lead">
            From fifteen-plus years of operational leadership to structuring high-growth enterprises, events, and venues — one body of work built on systems, clarity, and disciplined execution.
          </p>
        </div>
      </section>

      <section className="editorial-story">
        <div className="wrap editorial-grid">
          <ScrollRevealItem className="editorial-media" index={0}>
            <Image
              src="/images/img2.jpg"
              alt="Ella Chuku — Business Operations Strategist and Consultant"
              fill
              sizes="(max-width: 900px) 100vw, 42vw"
              style={{ objectFit: "cover", objectPosition: "center top" }}
            />
          </ScrollRevealItem>
          <ScrollRevealItem className="editorial-content" index={1}>
            <h2>More than a title. A standard of execution.</h2>
            <p className="drop-cap">
              Ella Chuku brings over fifteen years of hands-on leadership across business operations, events, entertainment and venue management — helping organisations turn complex ideas into disciplined, repeatable realities.
            </p>
            <p>
              As Principal Consultant at A2Z Events and Managing Partner at Future Now Innovations &amp; Concepts, she works closely with founders, institutions and executive teams to eliminate operational friction, build scalable frameworks and lead high-stakes projects from concept to delivery.
            </p>
            <p className="editorial-sig">— {site.name}</p>
          </ScrollRevealItem>
        </div>
      </section>

      <section className="long-version ruled" aria-labelledby="long-version-heading">
        <div className="wrap">
          <div className="long-version-intro">
            <span className="long-version-kicker">The Long Version</span>
            <h2 id="long-version-heading">One life, told properly.</h2>
            <p className="long-version-lead">
              Ella Chuku has built a career across business operations, events, entertainment, venue management, and systems development. What follows is the fuller account — how structured thinking, hands-on execution, and leadership across ventures come together in practice.
            </p>
          </div>

          <div className="long-version-chapters">
            {longVersionChapters.map((ch, idx) => (
              <ScrollRevealItem key={ch.number} index={idx} delayMs={80}>
                <article className="lv-chapter">
                  <aside className="lv-aside" aria-label={`Chapter ${ch.number}: ${ch.tag}`}>
                    <span className="lv-rule" aria-hidden="true" />
                    <span className="lv-num">{ch.number}</span>
                    <span className="lv-tag">{ch.tag}</span>
                  </aside>

                  <div className="lv-body">
                    <h3>{ch.heading}</h3>
                    {ch.paragraphs.map((text, pIdx) => (
                      <p key={pIdx}>{text}</p>
                    ))}
                    <Link className="lv-link" href={ch.ctaHref}>
                      {ch.ctaLabel} <span className="lv-arrow" aria-hidden="true">→</span>
                    </Link>
                  </div>
                </article>
              </ScrollRevealItem>
            ))}
          </div>
        </div>
      </section>

      <section className="bio-section ruled" aria-labelledby="biography-heading">
        <div className="wrap bio-grid">
          <div className="bio-sidebar">
            <span className="bio-kicker">Biography</span>
            <h2 id="biography-heading">Ella Chuku</h2>
            <p className="bio-subtitle">
              Business Operations Strategist, Events &amp; Entertainment Consultant, Venue Management Expert &amp; Systems Development Specialist.
            </p>

            <dl className="bio-meta">
              {bioHighlights.map((item, idx) => (
                <ScrollRevealItem key={item.dt} index={idx} delayMs={90}>
                  <div className="bio-meta-row">
                    <dt>{item.dt}</dt>
                    <dd>{item.dd}</dd>
                  </div>
                </ScrollRevealItem>
              ))}
            </dl>
          </div>

          <ScrollRevealItem className="bio-card" index={1} delayMs={100}>
            <p className="bio-dropcap">
              Ella Chuku is a Business Operations Strategist, Events &amp; Entertainment Consultant, Venue Management Expert and Systems Development Specialist. With over 15 years of professional experience, her work focuses on helping organisations build sustainable businesses through structure, systems and strategic execution.
            </p>
            <p>
              She is the Principal Consultant at A2Z Events (All To Zilch Events) and Managing Partner at Future Now Innovations &amp; Concepts.
            </p>
            <p className="bio-closing">
              Across every engagement, her emphasis remains clear: turn ambition into disciplined processes, strengthen day-to-day execution, and build operational foundations that last.
            </p>
          </ScrollRevealItem>
        </div>
      </section>

      <section className="profile journey-section" aria-labelledby="journey-heading">
        <div className="wrap">
          <div className="journey-head">
            <div>
              <span className="section-kicker">15+ Years in Practice</span>
              <h2 id="journey-heading">Career journey</h2>
            </div>
            <p className="journey-lead">
              A progression shaped by hands-on delivery across operations, live events, venue management, and systems development.
            </p>
          </div>

          <ol className="journey-list">
            {careerMilestones.map((item, idx) => (
              <li className="journey-item" key={item.period}>
                <ScrollRevealItem index={idx} delayMs={90}>
                  <div className="journey-row">
                    <div className="journey-stage">
                      <span className="journey-index">0{idx + 1}</span>
                      <span className="journey-period">{item.period}</span>
                    </div>
                    <div className="journey-content">
                      <h3>{item.role}</h3>
                      <div className="journey-org">{item.organisation}</div>
                      <p>{item.milestone}</p>
                    </div>
                  </div>
                </ScrollRevealItem>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="philosophy-section" aria-labelledby="philosophy-heading">
        <div className="wrap">
          <div className="philosophy-top">
            <div className="philosophy-intro">
              <span className="section-kicker">How Ella Works</span>
              <h2 id="philosophy-heading">Leadership &amp; philosophy</h2>
              <p className="philosophy-lead">
                Sustainable organisations are built deliberately. Ella’s approach brings together clear business architecture, steady operational discipline, people-first service, and focused execution.
              </p>
            </div>
            <blockquote className="philosophy-quote">
              “Structure turns good intentions into repeatable results—especially when the stakes and pace are high.”
            </blockquote>
          </div>

          <div className="philosophy-grid">
            {philosophyPillars.map((pillar, idx) => (
              <ScrollRevealItem key={pillar.title} index={idx} delayMs={90}>
                <article className="philosophy-card">
                  <span className="philosophy-num">{pillar.num}</span>
                  <h3>{pillar.title}</h3>
                  <p>{pillar.text}</p>
                </article>
              </ScrollRevealItem>
            ))}
          </div>
        </div>
      </section>

      <section id="organisations" className="ruled">
        <div className="wrap">
          <h2>Organisations</h2>
          <div className="cards">
            {organisations.map((o, idx) => (
              <ScrollRevealItem key={o.name} index={idx} delayMs={90}>
                <article className="card">
                  <h3>{o.name}</h3>
                  <div className="role">{o.role}</div>
                  <p className="muted">{o.description || "Approved description, logo and links to be added."}</p>
                </article>
              </ScrollRevealItem>
            ))}
          </div>
        </div>
      </section>

      <Cta
        title="Explore how Ella can support your organisation."
        buttons={[{ href: "/contact", label: "Work with Ella" }]}
      />
    </>
  );
}