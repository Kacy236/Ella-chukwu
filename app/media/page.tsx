"use client";

import type { CSSProperties, ReactNode } from "react";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Cta } from "@/components/Parts";
import { mediaFeatures, articles } from "@/lib/content";

/* ------------------------------------------------------------------ */
/*  MEDIA KIT DATA — edit everything in this block                     */
/* ------------------------------------------------------------------ */

/* Put the PDF in /public/media-kit/ and keep this name (or change it). */
const SPEAKER_KIT_PDF = "/media-kit/ella-chuku-speaker-kit.pdf";

/* Leave an href empty ("") to hide that button until you have the link. */
const socialLinks = [
  { label: "LinkedIn", href: "" },
  { label: "Instagram", href: "https://www.instagram.com/ellachuku_/" },
  { label: "Facebook", href: "" },
];

/* Draft bios built from the site copy. Review and edit before publishing. */
const bios = [
  {
    key: "one-line",
    label: "One-line bio",
    collapsible: false,
    text:
      "Ella Chuku is a business operations strategist, events and entertainment consultant and venue management expert, helping leaders build sustainable businesses through structure, strategy and systems.",
  },
  {
    key: "short",
    label: "Short bio",
    collapsible: false,
    text:
      "Ella Chuku is a Business Operations Strategist, Events & Entertainment Consultant, Venue Management Expert and Systems Development Specialist with over 15 years of experience across business operations, enterprise development, hospitality and the events industry. Since 2007 she has helped businesses move beyond ideas into structured, sustainable enterprises as Principal Consultant at A2Z Events and Managing Partner at Future Now Innovations & Concepts.",
  },
  {
    key: "mid",
    label: "Mid-length bio",
    collapsible: true,
    text:
      "Ella Chuku is a Business Operations Strategist, Events & Entertainment Consultant, Venue Management Expert and Systems Development Specialist with over 15 years of professional experience spanning business operations, enterprise development, hospitality and the events industry.\n\nAs Principal Consultant at A2Z Events (All To Zilch Events), she leads strategic and operational consulting across events, entertainment and hospitality, with a focus on production planning, run-of-show discipline, vendor and timeline control, and venue readiness.\n\nAs Managing Partner at Future Now Innovations & Concepts, she guides leaders toward strategic thinking, operational efficiency and sustainable growth, helping them build enterprises designed not just to start, but to last.",
  },
  {
    key: "long",
    label: "Long bio",
    collapsible: true,
    text:
      "Ella Chuku is a Business Operations Strategist, Events & Entertainment Consultant, Venue Management Expert and Systems Development Specialist with over 15 years of professional experience spanning business operations, enterprise development, hospitality and the events industry. Her approach is simple: build with structure, lead with strategy and grow with systems.\n\nSince 2007 she has helped businesses move beyond ideas into structured, sustainable and efficiently managed enterprises. Her work includes delivering 500+ events and activations, structuring 120+ businesses and teams, and managing 10+ venues.\n\nAs Principal Consultant at A2Z Events (All To Zilch Events), she leads strategic and operational consulting across events, entertainment and hospitality, focusing on the systems, management structures and customer experiences that keep events and venues running well.\n\nAs Managing Partner at Future Now Innovations & Concepts, she brings together strategic thinking, operational efficiency and sustainable business development, helping leaders build enterprises designed not just to start, but to last.\n\nElla speaks and advises on business structure, operational excellence and sustainable growth. Her keynote and workshop topics include building businesses that actually work, why systems matter, moving from chaos to control, and how founders evolve from doing everything to leading a business.",
  },
];

/* Headshots: swap these for your high-resolution originals in
   /public/media-kit/ when you have them (keep the file names in sync). */
const headshots = [
  { name: "Portrait 1", src: "/images/media1.jpg", file: "ella-chuku-portrait-1.jpg" },
  { name: "Portrait 2", src: "/images/img2.jpg", file: "ella-chuku-portrait-2.jpg" },
  { name: "Portrait 3", src: "/images/gallery-3.jpg", file: "ella-chuku-portrait-3.jpg" },
  { name: "Portrait 4", src: "/images/img1.jpg", file: "ella-chuku-portrait-4.jpg" },
];

/* "preview" is what shows on the card. "download" is the file people get.
   Add the files to /public/media-kit/ (the Ink logo already exists). */
const logos = [
  { name: "Logo – Ink", preview: "/images/logo-2.svg", download: "/images/logo-2.svg", file: "ella-chuku-logo-ink.svg", dark: false },
  { name: "Logo – Inkk", preview: "/images/logo-6.svg", download: "/images/logo-2.svg", file: "ella-chuku-logo-ink.svg", dark: false },
  { name: "Logo – Inkkk", preview: "/images/logo-4.svg", download: "/images/logo-2.svg", file: "ella-chuku-logo-ink.svg", dark: false },
  { name: "Logo – Inkkkk", preview: "/images/logo-2.svg", download: "/images/logo-2.svg", file: "ella-chuku-logo-ink.svg", dark: false },
];

const usageRules = [
  "Please do not crop, distort or apply filters to portraits.",
  "Use the official logo files provided. Do not recreate or modify them.",
  "Keep clear space around the logo equal to a quarter of its height.",
];

/* ------------------------------------------------------------------ */
/*  Small pieces                                                        */
/* ------------------------------------------------------------------ */

const icon = {
  width: 18,
  height: 18,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.8,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  "aria-hidden": true,
};

const DownloadIcon = () => (
  <svg {...icon}>
    <path d="M12 4v11M7.5 11 12 15.5 16.5 11M5 20h14" />
  </svg>
);
const CopyIcon = () => (
  <svg {...icon}>
    <rect x="9" y="9" width="11" height="11" rx="2" />
    <path d="M5 15V6a2 2 0 0 1 2-2h9" />
  </svg>
);
const CheckIcon = () => (
  <svg {...icon}>
    <path d="m5 12.5 4.5 4.5L19 7.5" />
  </svg>
);
const DocIcon = () => (
  <svg {...icon} width={28} height={28}>
    <path d="M7 3h7l5 5v13H7z" />
    <path d="M14 3v5h5M10 13h6M10 17h6" />
  </svg>
);

function CopyButton({ text, label }: { text: string; label: string }) {
  const [copied, setCopied] = useState(false);

  async function copy() {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      /* clipboard blocked: nothing to do */
    }
  }

  return (
    <button type="button" className="mk-btn mk-btn-line" onClick={copy}>
      {copied ? <CheckIcon /> : <CopyIcon />}
      <span aria-live="polite">{copied ? "Copied" : label}</span>
    </button>
  );
}

function BioCard({
  label,
  text,
  collapsible,
}: {
  label: string;
  text: string;
  collapsible: boolean;
}) {
  const [open, setOpen] = useState(!collapsible);
  const paragraphs = text.split("\n\n");

  return (
    <article className="mk-bio">
      <span className="mk-bio-label">{label}</span>
      <div className={`mk-bio-text ${open ? "is-open" : ""}`}>
        {paragraphs.map((p, i) => (
          <p key={i}>{p}</p>
        ))}
      </div>
      <div className="mk-bio-actions">
        {collapsible && (
          <button
            type="button"
            className="mk-more"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
          >
            {open ? "Show less" : "Show more"}
          </button>
        )}
        <CopyButton text={text} label={`Copy ${label.toLowerCase()}`} />
      </div>
    </article>
  );
}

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

/* ------------------------------------------------------------------ */
/*  Existing editorial placeholder content                              */
/* ------------------------------------------------------------------ */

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

/* ------------------------------------------------------------------ */
/*  Page                                                                */
/* ------------------------------------------------------------------ */

export default function Media() {
  return (
    <>
      <section className="med-hero" aria-labelledby="med-hero-heading">
        <div className="wrap med-hero-grid">
          <div className="med-hero-main">
            <span className="med-hero-kicker">Media Kit &amp; Insights</span>
            <h1 id="med-hero-heading">
              Everything you need, <em>in one place.</em>
            </h1>
            <p className="med-hero-lead">
              Official portraits, logos, bios and the speaker kit for press,
              events and partnerships, along with press features and written
              perspectives from Ella Chuku on business operations strategy,
              events and entertainment, venue management, and systems
              development.
            </p>
            <div className="btns med-hero-btns">
              <a className="btn solid" href="#speaker-kit">
                Download speaker kit
              </a>
              <Link className="btn ghost" href="/contact?type=Media">
                Media enquiries
              </Link>
            </div>
          </div>

          <aside className="med-hero-panel" aria-label="Media kit index">
            <span className="med-hero-panel-kicker">Media Kit</span>
            <h2>Voices from practice.</h2>
            <p>
              Insights drawn from 15+ years across A2Z Events, Future Now
              Innovations &amp; Concepts, and operational leadership.
            </p>

            <ul className="med-hero-links">
              <li>
                <a href="#speaker-kit">
                  <span>01</span>
                  <strong>Speaker kit &amp; bios</strong>
                  <span aria-hidden="true">→</span>
                </a>
              </li>
              <li>
                <a href="#assets">
                  <span>02</span>
                  <strong>Portraits &amp; logos</strong>
                  <span aria-hidden="true">→</span>
                </a>
              </li>
              <li>
                <a href="#features">
                  <span>03</span>
                  <strong>Features &amp; articles</strong>
                  <span aria-hidden="true">→</span>
                </a>
              </li>
            </ul>
          </aside>
        </div>
      </section>

      {/* Speaker kit */}
      <section id="speaker-kit" className="mk-kit" aria-labelledby="mk-kit-heading">
        <div className="wrap">
          <div className="mk-kit-card">
            <span className="mk-kit-icon">
              <DocIcon />
            </span>
            <h2 id="mk-kit-heading">Speaker kit</h2>
            <p>
              A one-pager with bio, speaking topics, formats and past
              engagements.
            </p>
            <div className="mk-kit-actions">
              <a className="mk-btn mk-btn-solid" href={SPEAKER_KIT_PDF} download>
                <DownloadIcon />
                <span>Download speaker kit (PDF)</span>
              </a>
              {socialLinks
                .filter((s) => s.href)
                .map((s) => (
                  <a
                    key={s.label}
                    className="mk-btn mk-btn-line"
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <span>{s.label}</span>
                  </a>
                ))}
            </div>
          </div>
        </div>
      </section>

      {/* Bios */}
      <section className="mk-bios" aria-labelledby="mk-bios-heading">
        <div className="wrap mk-bios-inner">
          <span className="mk-kicker">Bios</span>
          <h2 id="mk-bios-heading">Ready to copy &amp; paste</h2>
          <div className="mk-bio-list">
            {bios.map((b) => (
              <BioCard key={b.key} label={b.label} text={b.text} collapsible={b.collapsible} />
            ))}
          </div>
        </div>
      </section>

      {/* Portraits + logos */}
      <section id="assets" className="mk-assets" aria-labelledby="mk-photos-heading">
        <div className="wrap">
          <span className="mk-kicker mk-kicker-dark">Portraits</span>
          <h2 id="mk-photos-heading">Official photos</h2>

          <div className="mk-photo-grid">
            {headshots.map((h) => (
              <figure className="mk-photo" key={h.src}>
                <div className="mk-photo-frame">
                  <Image
                    src={h.src}
                    alt={`Ella Chuku — ${h.name}`}
                    fill
                    sizes="(max-width: 700px) 50vw, 25vw"
                    style={{ objectFit: "cover", objectPosition: "center top" }}
                  />
                </div>
                <figcaption>
                  <span>{h.name}</span>
                  <a
                    href={h.src}
                    download={h.file}
                    className="mk-dl"
                    aria-label={`Download ${h.name}`}
                  >
                    <DownloadIcon />
                  </a>
                </figcaption>
              </figure>
            ))}
          </div>

          <span className="mk-kicker mk-kicker-dark mk-sub">Brand assets</span>
          <h2>Logos &amp; marks</h2>

          <div className="mk-logo-grid">
            {logos.map((l) => (
              <figure className="mk-logo" key={l.name}>
                <div className={`mk-logo-frame ${l.dark ? "is-dark" : ""}`}>
                  <img src={l.preview} alt={l.name} className={l.dark ? "is-light" : ""} />
                </div>
                <figcaption>
                  <span>{l.name}</span>
                  <a
                    href={l.download}
                    download={l.file}
                    className="mk-dl"
                    aria-label={`Download ${l.name}`}
                  >
                    <DownloadIcon />
                  </a>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* Usage guidelines */}
      <section className="mk-usage" aria-labelledby="mk-usage-heading">
        <div className="wrap mk-usage-inner">
          <h2 id="mk-usage-heading">Usage guidelines</h2>
          <ul>
            {usageRules.map((r) => (
              <li key={r}>{r}</li>
            ))}
            <li>
              For custom requests or high-resolution files, please{" "}
              <Link href="/contact?type=Media">get in touch</Link>.
            </li>
          </ul>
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