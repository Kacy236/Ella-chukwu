"use client";

import type { CSSProperties, ReactNode } from "react";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Cta } from "@/components/Parts";
import { products, productCategories } from "@/lib/content";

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

const upcomingResourceTracks = [
  {
    code: "PUBLICATION · 01",
    title: "Operational Playbooks & Business Guides",
    summary:
      "Structured guides for founders and teams building sustainable operations, clear role ownership, and dependable execution.",
  },
  {
    code: "WORKBOOK · 02",
    title: "Event, Venue & Workflow Checklists",
    summary:
      "Practical planning tools and operating templates drawn from hands-on event consulting, venue management, and systems work.",
  },
  {
    code: "INSIGHT BRIEF · 03",
    title: "Leadership & Systems Reference Notes",
    summary:
      "Focused reference notes designed to help teams document processes, align execution, and sustain momentum.",
  },
];

export default function Books() {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");

  const categories = ["All", ...productCategories];

  const filteredProducts =
    selectedCategory === "All"
      ? products
      : products.filter((p) => {
          const item = p as { category?: string };
          return (item.category ?? "").toLowerCase() === selectedCategory.toLowerCase();
        });

  return (
    <>
      <section className="bks-hero" aria-labelledby="bks-hero-heading">
        <div className="wrap bks-hero-grid">
          <div className="bks-hero-main">
            <span className="bks-hero-kicker">Books &amp; Resources</span>
            <h1 id="bks-hero-heading">
              Practical ideas and resources for building with <em>greater clarity.</em>
            </h1>
            <p className="bks-hero-lead">
              Books, frameworks, and practical tools shaped by fifteen-plus years
              of business operations strategy, events and entertainment
              consulting, venue management, and systems development.
            </p>
            <div className="btns bks-hero-btns">
              <a className="btn solid" href="#catalogue">
                Browse resources
              </a>
              <Link className="btn ghost" href="/contact">
                Ask about bulk or custom copies
              </Link>
            </div>
          </div>

          <aside className="bks-hero-panel" aria-label="Catalogue overview">
            <span className="bks-hero-panel-kicker">Resource Library</span>
            <h2>Built for real-world application.</h2>
            <p>
              Clear frameworks you can put to work immediately across teams,
              events, and growing organisations.
            </p>

            <ul className="bks-hero-stats">
              <li>
                <span>Categories</span>
                <strong>{productCategories.length} Focus Areas</strong>
              </li>
              <li>
                <span>Available Titles</span>
                <strong>
                  {products.length === 0
                    ? "Launching Soon"
                    : `${products.length} Published`}
                </strong>
              </li>
              <li>
                <span>Format</span>
                <strong>Books, Guides &amp; Practical Tools</strong>
              </li>
            </ul>
          </aside>
        </div>
      </section>

      <section id="catalogue" className="bks-catalog-band" aria-labelledby="bks-catalog-heading">
        <div className="wrap">
          <div className="bks-section-head">
            <div>
              <span className="section-kicker">Publications &amp; Tools</span>
              <h2 id="bks-catalog-heading">Books &amp; resources</h2>
            </div>
            <p className="bks-section-lead">
              {products.length === 0
                ? "The storefront catalogue is currently being populated. Explore the planned tracks below or reach out for early inquiries."
                : "Filter by category to explore available books, guides, and resources."}
            </p>
          </div>

          <div className="bks-filter-bar" role="group" aria-label="Filter by category">
            {categories.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  className={`bks-filter-btn ${active ? "is-active" : ""}`}
                  aria-pressed={active}
                >
                  {category}
                </button>
              );
            })}
          </div>

          {filteredProducts.length === 0 ? (
            <div className="bks-grid">
              {upcomingResourceTracks.map((track, idx) => (
                <ScrollRevealItem key={track.title} index={idx} delayMs={90}>
                  <article className="bks-track-card">
                    <span className="bks-track-code">{track.code}</span>
                    <h3>{track.title}</h3>
                    <p>{track.summary}</p>
                  </article>
                </ScrollRevealItem>
              ))}

              <ScrollRevealItem index={upcomingResourceTracks.length} delayMs={90}>
                <article className="bks-track-card bks-track-soon">
                  <span className="bks-track-code">STOREFRONT</span>
                  <h3>
                    {products.length === 0
                      ? "Store opening soon"
                      : `No titles in "${selectedCategory}" yet`}
                  </h3>
                  <div className="role">
                    {products.length === 0
                      ? "No products in @/lib/content yet"
                      : "Try another category or view all titles"}
                  </div>
                  <p>
                    {products.length === 0
                      ? "Cover artwork, title details, descriptions, pricing, and direct View / Buy links will appear here once products are added to @/lib/content."
                      : "There are currently no published resources under this filter."}
                  </p>
                  <div className="btns">
                    {selectedCategory !== "All" ? (
                      <button
                        type="button"
                        className="btn ghost-dark"
                        onClick={() => setSelectedCategory("All")}
                      >
                        Show all resources
                      </button>
                    ) : (
                      <Link className="btn ghost-dark" href="/contact">
                        Request release updates
                      </Link>
                    )}
                  </div>
                </article>
              </ScrollRevealItem>
            </div>
          ) : (
            <div className="cards bks-product-cards">
              {filteredProducts.map((p, idx) => {
                const item = p as {
                  slug: string;
                  name: string;
                  description: string;
                  price: string;
                  image?: string;
                  category?: string;
                };

                return (
                  <ScrollRevealItem key={item.slug} index={idx} delayMs={90}>
                    <article className="card bks-product-card">
                      {item.image && (
                        <div className="bks-product-media">
                          <Image
                            src={item.image}
                            alt={item.name}
                            width={400}
                            height={500}
                          />
                        </div>
                      )}
                      {item.category && (
                        <span className="bks-product-cat">{item.category}</span>
                      )}
                      <h3>{item.name}</h3>
                      <p>{item.description}</p>
                      <div className="bks-product-foot">
                        <div className="role bks-product-price">{item.price}</div>
                        <Link className="btn solid" href={`/books/${item.slug}`}>
                          View / Buy
                        </Link>
                      </div>
                    </article>
                  </ScrollRevealItem>
                );
              })}
            </div>
          )}
        </div>
      </section>

      <Cta
        title="Planning a workshop, team training, or bulk order?"
        buttons={[{ href: "/contact", label: "Get in touch" }]}
      />
    </>
  );
}