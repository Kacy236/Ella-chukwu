"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import Reveal from "@/components/Reveal";
import { proofOfWork } from "@/lib/proof-of-work";

export type ExpertiseItem = {
  id: string;
  icon: ReactNode;
  tone: string;
  title: string;
  text: string;
};

/* In development, unconfirmed entries show as grey "awaiting" tiles so the
   layout can be checked. In production they are never shown. */
const PREVIEW_UNCONFIRMED = process.env.NODE_ENV !== "production";

export default function ExpertiseProof({ items }: { items: ExpertiseItem[] }) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const lastTrigger = useRef<HTMLElement | null>(null);
  const [activeId, setActiveId] = useState(items[0]?.id ?? "");

  useEffect(() => {
    return () => {
      document.documentElement.style.overflow = "";
    };
  }, []);

  function openFor(id: string, trigger: HTMLElement) {
    lastTrigger.current = trigger;
    setActiveId(id);
    dialogRef.current?.showModal();
    document.documentElement.style.overflow = "hidden";
  }

  function closeDialog() {
    dialogRef.current?.close();
  }

  function handleClosed() {
    document.documentElement.style.overflow = "";
    lastTrigger.current?.focus();
  }

  const active = items.find((i) => i.id === activeId) ?? items[0];
  const entries = proofOfWork[active?.id ?? ""] ?? [];
  const confirmed = entries.filter((e) => e.logo && e.href);
  const visible = PREVIEW_UNCONFIRMED ? entries : confirmed;

  return (
    <>
      <div className="grid4 home-kit-grid4">
        {items.map((s, i) => (
          <Reveal as="article" className="svc home-kit-svc" key={s.id} index={i} step={110}>
            <span className={`home-kit-icon home-kit-icon-${s.tone}`}>{s.icon}</span>
            <h3>{s.title}</h3>
            <p>{s.text}</p>
            <span className="home-kit-cue" aria-hidden="true">
              View proof of work <span>→</span>
            </span>
            {/* covers the whole card so it is one big click target */}
            <button
              type="button"
              className="home-kit-open"
              aria-haspopup="dialog"
              aria-label={`View proof of work: ${s.title}`}
              onClick={(e) => openFor(s.id, e.currentTarget)}
            />
          </Reveal>
        ))}
      </div>

      <dialog
        ref={dialogRef}
        className="pw-dialog"
        aria-labelledby="pw-title"
        onClose={handleClosed}
        onClick={(e) => {
          if (e.target === e.currentTarget) closeDialog(); // click on the dark backdrop
        }}
      >
        <div className="pw-inner">
          <div className="pw-head">
            <span className="pw-kicker">Proof of work</span>
            <h2 id="pw-title">Experience that speaks</h2>
            <p>
              A selection of organisations, institutions, venues and brands connected to
              Ella Chuku’s professional journey.
            </p>
            <button type="button" className="pw-close" aria-label="Close" onClick={closeDialog}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
                <path d="M6 6l12 12M18 6 6 18" />
              </svg>
            </button>
          </div>

          <div className="pw-tabs" role="tablist" aria-label="Areas of expertise">
            {items.map((s) => (
              <button
                key={s.id}
                type="button"
                role="tab"
                id={`pw-tab-${s.id}`}
                aria-selected={s.id === active?.id}
                aria-controls="pw-panel"
                className={`pw-tab ${s.id === active?.id ? "is-active" : ""}`}
                onClick={() => setActiveId(s.id)}
              >
                <span className={`pw-tab-icon tone-${s.tone}`}>{s.icon}</span>
                <span className="pw-tab-label">{s.title}</span>
              </button>
            ))}
          </div>

          <div
            className="pw-body"
            id="pw-panel"
            role="tabpanel"
            aria-labelledby={`pw-tab-${active?.id}`}
          >
            <p className="pw-lead">{active?.text}</p>

            {visible.length === 0 ? (
              <p className="pw-empty">
                Selected organisations for this area are being confirmed and will appear here.
              </p>
            ) : (
              <ul className="pw-grid">
                {visible.map((e) => {
                  const ready = Boolean(e.logo && e.href);
                  return (
                    <li key={e.name}>
                      {ready ? (
                        <a
                          className="pw-logo"
                          href={e.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`${e.name} (opens in a new tab)`}
                        >
                          <span className="pw-logo-img">
                            <img src={e.logo} alt={e.name} loading="lazy" />
                          </span>
                          <span className="pw-logo-name">{e.name}</span>
                        </a>
                      ) : (
                        <div className="pw-logo is-pending">
                          <span className="pw-logo-img">
                            <span className="pw-pending-name">{e.name}</span>
                          </span>
                          <span className="pw-logo-name">Awaiting logo &amp; link (dev only)</span>
                        </div>
                      )}
                    </li>
                  );
                })}
              </ul>
            )}
          </div>
        </div>
      </dialog>
    </>
  );
}