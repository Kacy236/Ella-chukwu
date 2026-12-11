"use client";

import type { CSSProperties, ReactNode } from "react";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Cta, Empty } from "@/components/Parts";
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
    heading: "Business strategy & enterprise development.",
    paragraphs: [
      "Since 2007, Ella Chuku has built a career around helping entrepreneurs, business leaders, and organisations move beyond ideas into structured, sustainable, and efficiently managed enterprises.",
      "Her approach centres on helping leaders identify operational gaps, establish effective systems, strengthen organisational structures, and develop strategies that support long-term growth.",
    ],
    ctaLabel: "Explore expertise",
    ctaHref: "/services",
  },
  {
    number: "02",
    tag: "OPERATIONS & SYSTEMS",
    heading: "Business operations & systems development.",
    paragraphs: [
      "Good intentions rarely survive without the right operational foundations behind them. Ella focuses on developing practical systems, workflows, and operating structures that enable businesses to function efficiently, maintain consistency, and scale sustainably.",
      "When internal processes and structures are clearly established, teams gain the discipline needed to execute reliably without constant friction.",
    ],
    ctaLabel: "View services",
    ctaHref: "/services",
  },
  {
    number: "03",
    tag: "EVENTS & HOSPITALITY",
    heading: "Events, entertainment & hospitality.",
    paragraphs: [
      "Through A2Z Events (All To Zilch Events), Ella brings strategic and operational perspectives to the business of events, entertainment, and hospitality.",
      "She has particular interest in the systems, management structures, and customer experiences that sustain successful enterprises in high-activity and venue environments.",
    ],
    ctaLabel: "Book or inquire",
    ctaHref: "/contact",
  },
  {
    number: "04",
    tag: "LEADERSHIP",
    heading: "Leadership & organisational development.",
    paragraphs: [
      "Sustainable growth requires intentional structures, effective systems, strategic leadership, and consistent execution—not ideas alone.",
      "Ella helps business owners and organisational leaders build teams, structures, and management systems that support effective execution and enduring performance.",
    ],
    ctaLabel: "Work with Ella",
    ctaHref: "/contact",
  },
  {
    number: "05",
    tag: "ENTERPRISE",
    heading: "Building through Future Now Innovations & Concepts.",
    paragraphs: [
      "Alongside her role as Principal Consultant at A2Z Events (All To Zilch Events), Ella serves as Managing Partner at Future Now Innovations & Concepts.",
      "Her leadership across both reflects a consistent commitment to strategic thinking, operational efficiency, and sustainable business development.",
    ],
    ctaLabel: "See organisations",
    ctaHref: "#organisations",
  },
  {
    number: "06",
    tag: "VOICE",
    heading: "Speaking, advisory & lasting standards.",
    paragraphs: [
      "Through her consulting and speaking engagements, Ella challenges conventional approaches to entrepreneurship and inspires business owners and emerging leaders to build organisations designed not just to start, but to last.",
      "Every conversation connects practical operational experience to long-term enterprise sustainability.",
    ],
    ctaLabel: "Invite Ella to speak",
    ctaHref: "/speaking#book",
  },
];

const bioHighlights = [
  {
  dt: "Experience",
  dd: "20+ years across event operations, venue management & project coordination",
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

const chapters = [
  { number: "01", kicker: "Operations & Systems", title: "The Strategist", summary: "Structuring workflows, governance and scalable operating systems.", href: "#long-version-heading", image: "/images/img3.jpg", alt: "Ella Chuku advising on business operations and strategy" },
  { number: "02", kicker: "Events & Entertainment", title: "The Consultant", summary: "Leading production and experiential delivery through A2Z Events.", href: "/events#events", image: "/images/img4.jpg", alt: "Ella Chuku overseeing events and entertainment execution" },
  { number: "03", kicker: "Spaces & Hospitality", title: "The Venue Expert", summary: "Managing high-traffic venues with disciplined standards.", href: "/events", image: "/images/img5.jpg", alt: "Ella Chuku in a venue management setting" },
  { number: "04", kicker: "Speaking & Advisory", title: "The Voice", summary: "Keynotes, workshops and executive guidance.", href: "/events#book", image: "/images/img6.jpg", alt: "Ella Chuku speaking and advising leaders" },
];

const careerMilestones = [
  {
    period: "Since 2007",
    role: "Foundations in Business Operations & Events",
    organisation: "Enterprise, Hospitality & Events",
    milestone:
      "Began building over 15 years of hands-on experience helping businesses move from early ideas into structured, efficiently managed operations.",
  },
  {
    period: "Systems & Structure",
    role: "Operational Architecture & Process Design",
    organisation: "Business Operations & Advisory",
    milestone:
      "Focused on identifying operational gaps, strengthening organisational structures, and establishing systems that support consistency and sustainable growth.",
  },
  {
    period: "Events & Venues",
    role: "Principal Consultant — Events, Entertainment & Hospitality",
    organisation: "A2Z Events (All To Zilch Events)",
    milestone:
      "Led strategic and operational consulting across events, entertainment, and hospitality, emphasising management structures and customer experience.",
  },
  {
    period: "Present",
    role: "Principal Consultant & Managing Partner",
    organisation: "A2Z Events & Future Now Innovations & Concepts",
    milestone:
      "Drives strategic leadership, operational efficiency, and speaking engagements—guiding leaders to build enterprises designed to last.",
  },
];

const philosophyPillars = [
  {
    num: "01",
    title: "Build with structure",
    text: "Sustainable enterprises start with intentional structures, clear roles, and operational foundations that support long-term growth.",
  },
  {
    num: "02",
    title: "Lead with strategy",
    text: "Strategic leadership aligns daily decisions with broader enterprise goals, turning ambition into disciplined direction.",
  },
  {
    num: "03",
    title: "Grow with systems",
    text: "Effective systems, management structures, and customer-focused processes allow organisations to scale consistently and endure.",
  },
  {
    num: "04",
    title: "Execute with consistency",
    text: "Ideas alone do not sustain a business—consistent execution and accountable teams turn plans into lasting reality.",
  },
];
const profileParagraphs = [
  "Ella Chuku is a seasoned Event Operations and Venue Management Professional with over 20 years of experience in event management, venue operations, project coordination and the delivery of large-scale corporate, institutional, entertainment and international events.",
  "Throughout her career, she has built extensive experience in managing event venues, overseeing operational activities, coordinating multidisciplinary teams and ensuring the effective execution of complex event projects. Her expertise spans venue management, facility operations, event planning, logistics, stakeholder engagement, vendor coordination and operational systems development.",
  "Her professional experience includes involvement in notable engagements such as MTN at 10, The Headies Awards, Mark Zuckerberg’s visit to Lagos, Sundar Pichai’s visit to Lagos, the Anambra State Investment Summit, Miss Earth Nigeria, the Climate Action African Forum (CAAF), Dave in Lagos and the EU-Nigeria Business Summit.",
  "She has also been associated with the management of established venues including Landmark Centre, The Podium, The Jewel Aeida, The EUI Centre, the International Conference Centre, Awka, the National Theatre, Lagos, and Hard Rock Lagos.",
  "Ella brings a management-driven approach to event delivery, combining operational planning, resource coordination, team supervision and stakeholder management to create efficient venue environments and successful event experiences.",
  "With a career spanning more than two decades, she brings practical industry knowledge, organisational leadership and the operational competence required to manage demanding event environments and support the delivery of high-level international engagements.",
];
export default function About() {
  return (
    <>
      <section className="about-hero">
        <div className="wrap about-hero-inner">
          <span className="about-hero-kicker">About · Since 2007</span>
          <h1>
            The Story of <em>Ella</em>
          </h1>
          <p className="about-hero-lead">
            Build with structure. Lead with strategy. Grow with systems — over 15 years of experience helping organisations turn ideas into structured, sustainable enterprises.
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
              Ella Chuku is a seasoned Event Operations and Venue Management Professional with over 20 years of experience managing large-scale corporate, entertainment, institutional and international events.
She specialises in venue and facility management, event planning, logistics, project coordination, vendor management, stakeholder engagement and team leadership. Her experience includes major events such as The Headies Awards, MTN at 10, Mark Zuckerberg and Sundar Pichai’s visits to Lagos, and the EU-Nigeria Business Summit.
            </p>
            <p>
              She has worked with prominent venues including Landmark Centre, The National Theatre, Hard Rock Lagos and the International Conference Centre, Awka.
Ella is recognised for her strong organisational leadership, strategic coordination and commitment to operational excellence, ensuring seamless event execution and exceptional venue management.
            </p>
            <p className="editorial-sig">— {site.name}</p>
          </ScrollRevealItem>
        </div>
      </section>

      <section className="chapters-band ruled">
  <div className="wrap">
    <div className="chapters-head">
      <h2>One career, multiple disciplines of impact.</h2>
    </div>
    <div className="chapters-grid">
      {chapters.map((ch, i) => (
        <article className="chapter-item" key={ch.title}>
          <ScrollRevealItem index={i % 2}>
            <Link className="chapter-media" href={ch.href} aria-label={`${ch.number} ${ch.title} — ${ch.kicker}`}>
              <Image
                src={ch.image}
                alt={ch.alt}
                fill
                sizes="(max-width: 860px) 100vw, 50vw"
                className="chapter-img"
                style={{ objectFit: "cover", objectPosition: "center top" }}
              />
              <span className="chapter-card-num" aria-hidden="true">{ch.number}</span>
            </Link>
          </ScrollRevealItem>
          <ScrollRevealItem className="chapter-body" index={(i % 2) + 1}>
            <h3><Link className="chapter-title-link" href={ch.href}>{ch.title}</Link></h3>
            <div className="chapter-kicker">{ch.kicker}</div>
            <p className="chapter-summary">{ch.summary}</p>
          </ScrollRevealItem>
        </article>
      ))}
    </div>
  </div>
</section>

      <section className="long-version ruled" aria-labelledby="long-version-heading">
        <div className="wrap">
          <div className="long-version-intro">
            <span className="long-version-kicker">The Long Version</span>
            <h2 id="long-version-heading">One life, told properly.</h2>
            <p className="long-version-lead">
              Ella Chuku’s work spans business strategy, operational systems, events, entertainment, hospitality, and leadership development. Here is how those pillars come together in practice.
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
      <span className="bio-kicker">Professional Profile</span>
      <h2 id="biography-heading">Ella Chuku</h2>
      <p className="bio-subtitle">
        Event Operations &amp; Venue Management Professional.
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
      {profileParagraphs.map((text, i) => (
        <p
          key={i}
          className={
            i === 0 ? "bio-dropcap" : i === profileParagraphs.length - 1 ? "bio-closing" : undefined
          }
        >
          {text}
        </p>
      ))}
      <p className="bio-closing">
        <em>Her professional philosophy is centred on effective management, operational excellence, strategic coordination and successful execution.</em>
      </p>
    </ScrollRevealItem>
  </div>
</section>

      <section className="profile journey-section" aria-labelledby="journey-heading">
        <div className="wrap">
          <div className="journey-head">
            <div>
              <span className="section-kicker">Since 2007 · 15+ Years</span>
              <h2 id="journey-heading">Career journey</h2>
            </div>
            <p className="journey-lead">
              A progression across business operations, enterprise development, hospitality, and events leadership.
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
              <span className="section-kicker">Guiding Philosophy</span>
              <h2 id="philosophy-heading">Leadership &amp; philosophy</h2>
              <p className="philosophy-lead">
                Sustainable businesses are not built on ideas alone. They require intentional structures, effective systems, strategic leadership and consistent execution.
              </p>
            </div>
            <blockquote className="philosophy-quote">
              “Build with structure. Lead with strategy. Grow with systems.”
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
          <div className="home-kit-head">
            <div>
              <span className="section-kicker">Leadership &amp; Practice</span>
              <h2>Organisations</h2>
            </div>
            <Link className="btn ghost-dark" href="/contact">
              Inquire about partnerships
            </Link>
          </div>

          {organisations.length === 0 ? (
            <div className="cards">
              <Empty title="No organisations listed yet">
                Verified organisation profiles will appear here once added.
              </Empty>
            </div>
          ) : (
            <div className="cards">
              {organisations.map((o, idx) => (
                <ScrollRevealItem key={o.name} index={idx} delayMs={90}>
                  <article className="card">
                    <span className="home-kit-num">0{idx + 1}</span>
                    <h3>{o.name}</h3>
                    <div className="role">{o.role}</div>
                    {o.description ? (
                      <p>{o.description}</p>
                    ) : (
                      <p className="muted">
                        Approved organisation overview, logo and links pending from Ella’s team.
                      </p>
                    )}
                    {o.href ? (
                      <a href={o.href} target="_blank" rel="noopener noreferrer">
                        Visit website →
                      </a>
                    ) : (
                      <Link href="/contact">Connect regarding {o.name} →</Link>
                    )}
                  </article>
                </ScrollRevealItem>
              ))}
            </div>
          )}
        </div>
      </section>

      <Cta
        title="Explore how Ella can support your organisation."
        buttons={[{ href: "/contact", label: "Work with Ella" }]}
      />
    </>
  );
}