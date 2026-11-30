"use client";

import type { CSSProperties, ReactNode } from "react";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { site } from "@/lib/content";
import EnquiryForm, { contactFields } from "@/components/EnquiryForm";

const RECIPIENT_EMAIL = "ellastics@gmail.com ";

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

const enquiryTracks = [
  {
    id: "operations",
    code: "01",
    title: "Business & Operations",
    note: "Strategy, systems & execution",
  },
  {
    id: "events",
    code: "02",
    title: "Events & Venues",
    note: "Production, flow & management",
  },
  {
    id: "speaking",
    code: "03",
    title: "Speaking & Panels",
    note: "Keynotes, workshops & moderation",
  },
  {
    id: "media",
    code: "04",
    title: "Media & Partnerships",
    note: "Interviews, press & collaborations",
  },
];

export default function Contact() {
  const [activeTrack, setActiveTrack] = useState<string>("01");

  const siteInfo = site as {
    email?: string;
    phone?: string;
    address?: string;
    socials: Array<{ label: string; href: string }>;
  };

  const targetEmail = siteInfo.email || RECIPIENT_EMAIL;
  const currentTrack =
    enquiryTracks.find((t) => t.code === activeTrack) ?? enquiryTracks[0];

  const directMailHref = `mailto:${encodeURIComponent(
    targetEmail
  )}?subject=${encodeURIComponent(
    `Enquiry [${currentTrack.code} · ${currentTrack.title}] — Ella Chuku`
  )}&body=${encodeURIComponent(
    `Enquiry Focus: ${currentTrack.title}\n\nDetails:\n`
  )}`;

  return (
    <>
      <section className="cnt-alt-masthead" aria-labelledby="cnt-alt-heading">
        <div className="wrap cnt-alt-masthead-grid">
          <div className="cnt-alt-masthead-left">
            <div className="cnt-alt-eyebrow">
              <span>Direct Desk</span>
              <span className="cnt-alt-dot" aria-hidden="true" />
              <span>Enquiries &amp; Bookings</span>
            </div>

            <h1 id="cnt-alt-heading">
              Let’s start a <span>real</span> conversation.
            </h1>

            <p className="cnt-alt-lead">
              Whether you are planning an event, strengthening business
              operations, inviting Ella to speak, or reaching out for press and
              collaborations, start here or email{" "}
              <a href={`mailto:${targetEmail}`}>{targetEmail}</a>.
            </p>
          </div>

          <div className="cnt-alt-masthead-right">
            <span className="cnt-alt-pick-label">Select an enquiry focus</span>
            <div className="cnt-alt-track-grid" role="group" aria-label="Enquiry focus">
              {enquiryTracks.map((track) => {
                const isSelected = activeTrack === track.code;
                return (
                  <button
                    key={track.id}
                    type="button"
                    onClick={() => setActiveTrack(track.code)}
                    className={`cnt-alt-track-pill ${isSelected ? "is-selected" : ""}`}
                    aria-pressed={isSelected}
                  >
                    <span className="cnt-alt-track-code">{track.code}</span>
                    <strong>{track.title}</strong>
                    <small>{track.note}</small>
                  </button>
                );
              })}
            </div>

            <div className="cnt-alt-quick-row">
              <a className="cnt-alt-anchor-btn" href="#message-desk">
                Jump to message form ↓
              </a>
              <Link className="cnt-alt-secondary-link" href="/speaking#book">
                Dedicated speaking form →
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section id="message-desk" className="cnt-alt-workspace" aria-labelledby="cnt-desk-heading">
        <div className="wrap cnt-alt-workspace-grid">
          <ScrollRevealItem className="cnt-alt-form-shell" index={0}>
            <div className="cnt-alt-form-box">
              <div className="cnt-alt-form-header">
                <div>
                  <span className="cnt-alt-tag">
                    Selected Focus · {currentTrack.code} — {currentTrack.title}
                  </span>
                  <h2 id="cnt-desk-heading">Send a note</h2>
                </div>
                <p className="muted">
                  Share dates, context, or goals—enquiries route to{" "}
                  <a href={`mailto:${targetEmail}`}>{targetEmail}</a>.
                </p>
              </div>

              <EnquiryForm
                kind="contact"
                fields={contactFields}
                button="Send message"
                recipientEmail={targetEmail}
                focus={currentTrack.title}
              />

              <div className="cnt-alt-mail-fallback">
                <span>Prefer your email client?</span>
                <a href={directMailHref}>
                  Email {targetEmail} directly →
                </a>
              </div>
            </div>
          </ScrollRevealItem>

          <ScrollRevealItem className="cnt-alt-ledger-col" index={1} delayMs={90}>
            <aside className="cnt-alt-ledger" aria-label="Contact details and channels">
              <div className="cnt-alt-ledger-block">
                <span className="cnt-alt-ledger-label">Correspondence</span>
                <h3>Direct channels</h3>

                <div className="cnt-alt-detail-item">
                  <span>Email</span>
                  <a href={`mailto:${targetEmail}`}>{targetEmail}</a>
                </div>

                {siteInfo.phone && (
                  <div className="cnt-alt-detail-item">
                    <span>Telephone</span>
                    <a href={`tel:${siteInfo.phone}`}>{siteInfo.phone}</a>
                  </div>
                )}

                {siteInfo.address && (
                  <div className="cnt-alt-detail-item">
                    <span>Location</span>
                    <p>{siteInfo.address}</p>
                  </div>
                )}

                <div className="cnt-alt-detail-item">
                  <span>Leadership &amp; Practice</span>
                  <p>
                    Principal Consultant, A2Z Events (All To Zilch Events) ·
                    Managing Partner, Future Now Innovations &amp; Concepts
                  </p>
                </div>
              </div>

              <div className="cnt-alt-ledger-block cnt-alt-ledger-forest">
                <span className="cnt-alt-ledger-label">Profiles &amp; Links</span>
                <h3>Connect online</h3>

                {siteInfo.socials.length > 0 ? (
                  <ul className="cnt-alt-social-list">
                    {siteInfo.socials.map((s) => (
                      <li key={s.href}>
                        <a
                          href={s.href}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          <span>{s.label}</span>
                          <span aria-hidden="true">↗</span>
                        </a>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="cnt-alt-forest-note">
                    Approved social links will appear here once added in
                    lib/content.ts.
                  </p>
                )}
              </div>
            </aside>
          </ScrollRevealItem>
        </div>
      </section>
    </>
  );
}