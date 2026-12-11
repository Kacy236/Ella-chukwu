"use client";

import type { CSSProperties, ReactNode } from "react";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { speaking } from "@/lib/content";
import EnquiryForm, { speakingFields } from "@/components/EnquiryForm";

const SPEAKING_EMAIL = "ellastics@gmail.com";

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

/* Role types, so the page never implies she managed every event.
   Use one of: "Managed" | "Coordinated" | "Consulted" | "Contributed"
   Leave roleType out until confirmed and the card shows "To be confirmed". */
type EventItem = {
  name: string;
  year: string;
  location: string;
  roleType?: "Managed" | "Coordinated" | "Consulted" | "Contributed";
  role?: string;
  description: string;
  image?: string; // e.g. "/images/events/mtn-at-10.jpg"
};

const selectedEvents: EventItem[] = [
  { name: "MTN at 10", year: "2010", location: "Nigeria", description: "A landmark corporate anniversary celebration." },
  { name: "Mark Zuckerberg’s Lagos Engagement", year: "2016", location: "Lagos, Nigeria", description: "A high-profile international visit requiring close operational coordination." },
  { name: "The Headies Awards", year: "2017", location: "Nigeria", description: "A major entertainment awards production." },
  { name: "Sundar Pichai’s Lagos Engagement", year: "2017", location: "Lagos, Nigeria", description: "A high-profile international visit requiring close operational coordination." },
  { name: "Anambra State Investment Summit", year: "2023", location: "Anambra State, Nigeria", description: "A major investment-focused engagement bringing together stakeholders to explore investment opportunities, enterprise development and economic growth." },
  { name: "Miss Earth Nigeria", year: "2023", location: "Nigeria", description: "A national pageant and entertainment production." },
  { name: "Climate Action African Forum (CAAF)", year: "2024", location: "Nigeria", description: "A multi-stakeholder forum on climate action across Africa." },
  { name: "Dave in Lagos", year: "2026", location: "Lagos, Nigeria", description: "An international entertainment engagement." },
  { name: "EU-Nigeria Business Summit", year: "2026", location: "Nigeria", description: "A business summit connecting European and Nigerian stakeholders." },
];

const upcomingEvents: EventItem[] = [
  { name: "CANEX 2027", year: "2027", location: "To be confirmed", description: "An upcoming engagement. Details will be published once confirmed." },
];

type VenueItem = { name: string; location: string; description: string; image?: string };

const venues: VenueItem[] = [
  { name: "Landmark Centre", location: "Lagos", description: "Involvement to be confirmed." },
  { name: "The Podium", location: "Nigeria", description: "Involvement to be confirmed." },
  { name: "The Jewel Aeida", location: "Lagos", description: "Involvement to be confirmed." },
  { name: "The EUI Centre", location: "Nigeria", description: "Involvement to be confirmed." },
  { name: "International Conference Centre, Awka", location: "Awka, Anambra State", description: "Involvement to be confirmed." },
  { name: "National Theatre, Lagos", location: "Lagos", description: "Involvement to be confirmed." },
  { name: "Hard Rock Lagos", location: "Lagos", description: "Involvement to be confirmed." },
];

const speakingTopics = [
  "Building Operational Structures That Scale",
  "Turning Strategy Into Repeatable Execution",
  "The Business of Events & Entertainment",
  "Venue Management & Operational Excellence",
  "Leadership, Systems & Organisational Development",
  "Building Sustainable Businesses Through Structure",
];

const speakingFormats = [
  "Keynote presentations",
  "Conference and summit sessions",
  "Panel discussions",
  "Corporate workshops",
  "Leadership retreats",
  "Fireside conversations",
];

function EventCard({ item, index }: { item: EventItem; index: number }) {
  return (
    <ScrollRevealItem index={index % 3} delayMs={90}>
      <article className="evt-card">
        <div className="evt-card-media">
          {item.image ? (
            <Image
              src={item.image}
              alt={item.name}
              fill
              sizes="(max-width: 860px) 100vw, 33vw"
              style={{ objectFit: "cover", objectPosition: "center" }}
            />
          ) : (
            <span className="evt-card-placeholder" aria-hidden="true">
              {item.year}
            </span>
          )}
        </div>
        <div className="evt-card-body">
          <h3>{item.name}</h3>
          <div className="evt-card-meta">
            {item.year} | {item.location}
          </div>
          <div className="evt-card-role">
            <span>Role</span>
            {item.roleType
              ? `${item.roleType}${item.role ? ` · ${item.role}` : ""}`
              : "To be confirmed"}
          </div>
          <p>{item.description}</p>
        </div>
      </article>
    </ScrollRevealItem>
  );
}

export default function Events() {
  const directSpeakingMailto = `mailto:${SPEAKING_EMAIL}?subject=${encodeURIComponent(
    "Speaking Invitation — Ella Chuku"
  )}&body=${encodeURIComponent(
    "Enquiry Focus: Speaking & Events\nEvent Name:\nEvent Date:\nLocation:\nProposed Topic:\nFormat:\nDetails:\n"
  )}`;

  return (
    <>
      {/* 1. Hero */}
<section className="evt-hero" aria-labelledby="evt-hero-heading">
  <div className="wrap evt-hero-grid">
    <div className="evt-hero-copy">
      <span className="evt-kicker evt-kicker-line">Events &amp; Professional Engagements</span>
      <h1 id="evt-hero-heading">
        Behind the Events.
        <em>Beyond the Execution.</em>
      </h1>
      <p className="evt-hero-lead">
        A portfolio of events, summits, conferences, entertainment productions and institutional engagements shaped by strategic planning, operational leadership and effective execution.
      </p>
      <div className="btns evt-hero-actions">
        <Link className="btn solid" href="#events">View selected events</Link>
        <Link className="btn ghost" href="#book">Invite Ella to speak</Link>
      </div>
    </div>

    <aside className="evt-hero-card" aria-label="Portfolio snapshot">
      <span className="evt-hero-card-kicker">Portfolio snapshot</span>
      <p>
        Across corporate, entertainment, hospitality and institutional environments, Ella has contributed to the management, coordination and operational delivery of major events.
      </p>
      <ul className="evt-hero-stats">
        <li><strong>20+</strong><span>Years of experience</span></li>
        <li><strong>{selectedEvents.length}</strong><span>Selected events</span></li>
        <li><strong>{venues.length}</strong><span>Venues</span></li>
        <li><strong>{upcomingEvents.length}</strong><span>Upcoming</span></li>
      </ul>
    </aside>
  </div>

  {/* Scrolling strip of event names */}
  <div className="evt-hero-strip" aria-hidden="true">
    <div className="evt-hero-strip-track">
      {[0, 1].map((n) => (
        <ul key={n} className="evt-hero-strip-group">
          {selectedEvents.map((e) => (
            <li key={`${n}-${e.name}`}>
              <span>{e.year}</span>
              {e.name}
            </li>
          ))}
        </ul>
      ))}
    </div>
  </div>
</section>

      {/* 2. Selected events (main attraction) */}
      <section id="events" className="evt-events-band" aria-labelledby="evt-events-heading">
        <div className="wrap">
          <div className="spk-section-head">
            <div>
              <span className="section-kicker">Evidence of Experience</span>
              <h2 id="evt-events-heading">Selected events</h2>
            </div>
            <p className="spk-section-lead">
              Events and engagements Ella has worked on, with her role in each.
            </p>
          </div>

          <div className="evt-grid">
            {selectedEvents.map((e, i) => (
              <EventCard key={e.name} item={e} index={i} />
            ))}
          </div>

          <div className="evt-upcoming">
            <h3>Upcoming engagements</h3>
            <div className="evt-grid">
              {upcomingEvents.map((e, i) => (
                <EventCard key={e.name} item={e} index={i} />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 3. Venues */}
      <section className="evt-venues-band ruled" aria-labelledby="evt-venues-heading">
        <div className="wrap">
          <div className="spk-section-head">
            <div>
              <span className="section-kicker">Evidence of Operational Expertise</span>
              <h2 id="evt-venues-heading">Venues. Operations. Experiences.</h2>
            </div>
            <p className="spk-section-lead">
              Her experience extends beyond event delivery to venue management, operational coordination and the systems required to keep complex spaces functioning effectively.
            </p>
          </div>

          <div className="evt-venue-grid">
            {venues.map((v, i) => (
              <ScrollRevealItem key={v.name} index={i % 4} delayMs={80}>
                <article className="evt-venue">
                  <div className="evt-venue-media">
                    {v.image ? (
                      <Image
                        src={v.image}
                        alt={v.name}
                        fill
                        sizes="(max-width: 860px) 100vw, 25vw"
                        style={{ objectFit: "cover" }}
                      />
                    ) : (
                      <span aria-hidden="true">0{i + 1}</span>
                    )}
                  </div>
                  <h3>{v.name}</h3>
                  <div className="evt-venue-loc">{v.location}</div>
                  <p>{v.description}</p>
                </article>
              </ScrollRevealItem>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Speaking */}
      <section className="evt-speaking-band" aria-labelledby="evt-speaking-heading">
        <div className="wrap">
          <div className="evt-speaking-head">
            <span className="evt-kicker">Speaking &amp; Engagements</span>
            <h2 id="evt-speaking-heading">
              Ideas that bring structure to <em>ambition.</em>
            </h2>
            <p>
              Ella Chuku shares practical insights on building sustainable businesses, strengthening operations, managing venues and transforming strategic ambitions into effective execution.
            </p>
            <p>
              Her speaking engagements are designed for conferences, corporate teams, business forums, leadership programmes and industry gatherings.
            </p>
          </div>

          <div className="evt-speaking-cols">
            <ScrollRevealItem index={0}>
              <h3>Speaking topics</h3>
              <ol className="evt-list">
                {speakingTopics.map((t, i) => (
                  <li key={t}>
                    <span>0{i + 1}</span>
                    {t}
                  </li>
                ))}
              </ol>
            </ScrollRevealItem>

            <ScrollRevealItem index={1} delayMs={90}>
              <h3>Speaking formats</h3>
              <ul className="evt-list evt-list-plain">
                {speakingFormats.map((f) => (
                  <li key={f}>{f}</li>
                ))}
              </ul>
              <div className="btns">
                <Link className="btn solid" href="#book">
                  Invite Ella to speak
                </Link>
                {speaking.speakerKitUrl && (
                  <a className="btn ghost" href={speaking.speakerKitUrl} download>
                    Download speaker kit
                  </a>
                )}
              </div>
            </ScrollRevealItem>
          </div>
        </div>
      </section>

      {/* 5. Booking */}
      <section id="book" className="profile spk-book-band" aria-labelledby="spk-book-heading">
        <div className="wrap spk-book-grid">
          <ScrollRevealItem className="spk-book-aside" index={0}>
            <span className="section-kicker">Booking &amp; Invitations</span>
            <h2 id="spk-book-heading">Book Ella for Your Next Event.</h2>
            <p className="spk-book-lead">
              Whether you’re organising a conference, business summit, corporate gathering, leadership programme or industry forum, Ella brings practical experience and strategic perspectives to every engagement.
            </p>
            <ul className="spk-book-notes">
              <li>Keynotes, fireside chats, panels &amp; workshops</li>
              <li>Customised around your event theme &amp; audience</li>
              <li>
                Direct desk: <a href={directSpeakingMailto}>{SPEAKING_EMAIL}</a>
              </li>
            </ul>
          </ScrollRevealItem>

          <ScrollRevealItem className="spk-book-form-wrap" index={1} delayMs={90}>
            <div className="spk-book-card">
              <EnquiryForm
                kind="speaking"
                fields={speakingFields}
                button="Send event enquiry"
                recipientEmail={SPEAKING_EMAIL}
                focus="Events & Speaking"
              />
            </div>
          </ScrollRevealItem>
        </div>
      </section>
    </>
  );
}