"use client";

import type { CSSProperties, ReactNode } from "react";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { speaking, engagements } from "@/lib/content";
import EnquiryForm, { speakingFields } from "@/components/EnquiryForm";

const SPEAKING_EMAIL = "ellastics@gmail.com ";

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

const speakerIntroParagraphs = [
  "Ella Chuku is a Business Operations Strategist, Events & Entertainment Consultant, Venue Management Expert, and Systems Development Specialist with over fifteen years of practical leadership experience.",
  "She is the Principal Consultant at A2Z Events (All To Zilch Events) and Managing Partner at Future Now Innovations & Concepts, working with founders, institutions, and teams to turn ambitious plans into structured, repeatable execution.",
  "On stage and in the room, Ella focuses on practical clarity—helping audiences move past abstract theory to build real operational discipline, stronger systems, and dependable delivery.",
];

const audienceFitPoints = [
  "Founders & executive leadership teams scaling operations",
  "Conferences, business forums & industry summits",
  "Event, entertainment & hospitality organisations",
  "Corporate workshops & leadership offsites",
];

const trackRecordHighlights = [
  {
    code: "KEYNOTE & STRATEGY",
    title: "Building Operational Structure That Scales",
    context: "Founders, Executive Teams & Growth Forums",
    summary:
      "Practical frameworks for moving past founder bottlenecks, defining ownership, and establishing steady operating rhythms.",
  },
  {
    code: "PRODUCTION & VENUES",
    title: "Discipline Behind Live Events & Active Spaces",
    context: "Event Producers, Venues & Hospitality Teams",
    summary:
      "How calm coordination, clear run-of-show standards, and guest readiness protect quality when live stakes are high.",
  },
  {
    code: "SYSTEMS & LEADERSHIP",
    title: "Turning Strategy Into Repeatable Execution",
    context: "Leadership Offsites, Workshops & Panels",
    summary:
      "Aligning people, workflows, and accountability so teams execute consistently without daily friction.",
  },
];

export default function Speaking() {
  const directSpeakingMailto = `mailto:${encodeURIComponent(
    SPEAKING_EMAIL
  )}?subject=${encodeURIComponent(
    "Speaking Invitation — Ella Chuku"
  )}&body=${encodeURIComponent(
    "Enquiry Focus: Speaking & Keynotes\nEvent Name:\nEvent Date:\nLocation:\nProposed Topic:\nFormat:\nDetails:\n"
  )}`;

  return (
    <>
      <section className="spk-hero" aria-labelledby="spk-hero-heading">
        <div className="wrap spk-hero-grid">
          <div className="spk-hero-main">
            <p className="titles spk-hero-titles">Ella Chuku | Speaker</p>
            <h1 id="spk-hero-heading">
              Ideas that bring structure to <em>ambition.</em>
            </h1>
            <p className="spk-hero-lead">
              Ella speaks on building sustainable businesses, strengthening
              operations and turning strategy into effective execution—for
              conferences, corporate teams, panels, and leadership forums.
            </p>
            <div className="btns spk-hero-btns">
              <Link className="btn solid" href="#book">
                Invite Ella to speak
              </Link>
              {speaking.speakerKitUrl && (
                <a className="btn ghost" href={speaking.speakerKitUrl} download>
                  Download speaker kit
                </a>
              )}
            </div>
          </div>

          <aside className="spk-hero-card" aria-label="Speaking snapshot">
            <span className="spk-hero-card-kicker">Speaking Profile</span>
            <h2>Practical clarity on stage &amp; in the room.</h2>
            <p>
              Grounded in 15+ years across operations, events, venue management,
              and systems development.
            </p>

            <ul className="spk-hero-highlights">
              <li>
                <span>Topics</span>
                <strong>{speaking.topics.length} Core Keynotes &amp; Talks</strong>
              </li>
              <li>
                <span>Formats</span>
                <strong>{speaking.formats.length} Session Formats</strong>
              </li>
              <li>
                <span>Lead Roles</span>
                <strong>A2Z Events &amp; Future Now Innovations</strong>
              </li>
            </ul>
          </aside>
        </div>
      </section>

      <section className="spk-intro-band" aria-labelledby="spk-intro-heading">
        <div className="wrap spk-intro-grid">
          <ScrollRevealItem className="spk-intro-bio" index={0}>
            <span className="section-kicker">Speaker Introduction</span>
            <h2 id="spk-intro-heading">Ready for hosts, moderators &amp; programmes.</h2>
            {speakerIntroParagraphs.map((text, idx) => (
              <p key={idx} className={idx === 0 ? "mt" : undefined}>
                {text}
              </p>
            ))}
          </ScrollRevealItem>

          <ScrollRevealItem className="spk-intro-side" index={1} delayMs={90}>
            <div className="spk-fit-box">
              <h3>Ideal For</h3>
              <ul className="spk-fit-list">
                {audienceFitPoints.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
              <div className="spk-fit-foot">
                <span>Need a custom talk brief or bio?</span>
                <Link className="lv-link" href="#book">
                  Request details <span className="lv-arrow" aria-hidden="true">→</span>
                </Link>
              </div>
            </div>
          </ScrollRevealItem>
        </div>
      </section>

      <section className="profile spk-topics-band" aria-labelledby="spk-topics-heading">
        <div className="wrap">
          <div className="spk-section-head">
            <div>
              <span className="section-kicker">Keynotes &amp; Sessions</span>
              <h2 id="spk-topics-heading">Speaking topics</h2>
            </div>
            <p className="spk-section-lead">
              Tailored to your audience’s stage of growth—from operational
              foundations to high-stakes execution.
            </p>
          </div>

          <ol className="spk-topic-list">
            {speaking.topics.map((t, idx) => (
              <li key={t}>
                <ScrollRevealItem index={idx} delayMs={80}>
                  <div className="spk-topic-row">
                    <span className="spk-topic-num">0{idx + 1}</span>
                    <span className="spk-topic-title">{t}</span>
                    <Link
                      className="spk-topic-cta"
                      href={`/contact?topic=${encodeURIComponent(t)}#book`}
                    >
                      Inquire <span aria-hidden="true">→</span>
                    </Link>
                  </div>
                </ScrollRevealItem>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="spk-formats-band" aria-labelledby="spk-formats-heading">
        <div className="wrap">
          <div className="spk-section-head">
            <div>
              <span className="section-kicker">How She Delivers</span>
              <h2 id="spk-formats-heading">Speaking formats</h2>
            </div>
            <p className="spk-section-lead">
              Structured formats and adaptable delivery styles designed to fit
              both keynote stages and interactive working sessions.
            </p>
          </div>

          <div className="two alt spk-formats-grid">
            <ScrollRevealItem index={0}>
              <div className="spk-formats-col">
                <h3>Session Formats</h3>
                <ul className="plain spk-formats-plain">
                  {speaking.formats.map((f, idx) => (
                    <li key={f}>
                      <span className="spk-format-idx">0{idx + 1}</span>
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </ScrollRevealItem>

            <div className="styles spk-styles-col">
              {speaking.styles.map((s, idx) => (
                <ScrollRevealItem key={s.title} index={idx + 1} delayMs={85}>
                  <div className="spk-style-card">
                    <span className="spk-style-label">DELIVERY STYLE · 0{idx + 1}</span>
                    <h3>{s.title}</h3>
                    <p>{s.text}</p>
                  </div>
                </ScrollRevealItem>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="ruled spk-engagements-band" aria-labelledby="spk-engagements-heading">
        <div className="wrap">
          <div className="spk-section-head">
            <div>
              <span className="section-kicker">Track Record</span>
              <h2 id="spk-engagements-heading">Past engagements</h2>
            </div>
            <p className="spk-section-lead">
              {engagements.length === 0
                ? "Verified event appearances and archived session highlights."
                : "Verified appearances, panel contributions, and speaking milestones."}
            </p>
          </div>

          {engagements.length === 0 ? (
            <div className="spk-track-grid">
              {trackRecordHighlights.map((item, idx) => (
                <ScrollRevealItem key={item.title} index={idx} delayMs={90}>
                  <article className="spk-track-card">
                    <span className="spk-track-code">{item.code}</span>
                    <h3>{item.title}</h3>
                    <div className="role">{item.context}</div>
                    <p>{item.summary}</p>
                  </article>
                </ScrollRevealItem>
              ))}

              <ScrollRevealItem index={trackRecordHighlights.length} delayMs={90}>
                <article className="spk-track-card spk-track-archive">
                  <span className="spk-track-code">VERIFIED ARCHIVE</span>
                  <h3>Event appearances &amp; stage photos</h3>
                  <div className="role">Pending confirmation</div>
                  <p>
                    Confirmed event titles, organisers, dates, locations, roles,
                    and photographs will be published here as they are verified.
                  </p>
                </article>
              </ScrollRevealItem>
            </div>
          ) : (
            <div className="cards">
              {engagements.map((e, idx) => (
                <ScrollRevealItem key={e.event + e.date} index={idx} delayMs={90}>
                  <article className="card spk-engagement-card">
                    {e.image && (
                      <Image
                        src={e.image}
                        alt={e.event}
                        width={600}
                        height={400}
                      />
                    )}
                    <h3>{e.event}</h3>
                    <div className="role">
                      {e.organiser} · {e.date} · {e.location}
                    </div>
                    <p>{e.role}</p>
                  </article>
                </ScrollRevealItem>
              ))}
            </div>
          )}
        </div>
      </section>

      <section id="book" className="profile spk-book-band" aria-labelledby="spk-book-heading">
        <div className="wrap spk-book-grid">
          <ScrollRevealItem className="spk-book-aside" index={0}>
            <span className="section-kicker">Booking &amp; Invitations</span>
            <h2 id="spk-book-heading">Book Ella</h2>
            <p className="spk-book-lead">
              Share your event dates, format, audience profile, and topic
              direction. Enquiries route to{" "}
              <a href={`mailto:${SPEAKING_EMAIL}`}>{SPEAKING_EMAIL}</a>, and
              we’ll follow up with availability and next steps.
            </p>
            <ul className="spk-book-notes">
              <li>Keynotes, fireside chats, panels &amp; workshops</li>
              <li>Customised around your event theme &amp; audience</li>
              <li>
                Direct desk:{" "}
                <a href={directSpeakingMailto}>{SPEAKING_EMAIL}</a>
              </li>
            </ul>
          </ScrollRevealItem>

          <ScrollRevealItem className="spk-book-form-wrap" index={1} delayMs={90}>
            <div className="spk-book-card">
              <EnquiryForm
                kind="speaking"
                fields={speakingFields}
                button="Send speaking enquiry"
                recipientEmail={SPEAKING_EMAIL}
                focus="Speaking & Keynotes"
              />
            </div>
          </ScrollRevealItem>
        </div>
      </section>
    </>
  );
}