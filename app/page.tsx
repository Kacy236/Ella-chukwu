import Link from "next/link";
import Image from "next/image";
import type { CSSProperties, ReactNode } from "react";
import { site, organisations, mediaFeatures, products } from "@/lib/content";
import CountUpStat from "@/components/CountUpStat";
import Reveal from "@/components/Reveal";
import { Cta } from "@/components/Parts";

const iconProps = {
  width: 28,
  height: 28,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.6,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  "aria-hidden": true,
};

/* Strategy & enterprise development: chess rook (strategy, built structure) */
const StrategyIcon = (
  <svg {...iconProps}>
    <path d="M7 9V4h2v2h2V4h2v2h2V4h2v5z" />
    <path d="M8.6 9 8 17M15.4 9l.6 8" />
    <path d="M7 21l1-4h8l1 4zM5.5 21h13" />
  </svg>
);

/* Operations & systems: gear / cog */
const SystemsIcon = (
  <svg {...iconProps}>
    <circle cx="12" cy="12" r="6.5" />
    <circle cx="12" cy="12" r="2.6" />
    <path d="M12 2.5V5.5M12 18.5v3M2.5 12h3M18.5 12h3M5.3 5.3l2 2M16.7 16.7l2 2M18.7 5.3l-2 2M7.3 16.7l-2 2" />
  </svg>
);

/* Events, entertainment & hospitality: event ticket */
const EventsIcon = (
  <svg {...iconProps}>
    <path d="M3 9a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v1.5a1.5 1.5 0 0 0 0 3V15a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-1.5a1.5 1.5 0 0 0 0-3V9Z" />
    <path d="M15 7v10" strokeDasharray="2 2" />
    <path d="m9 9.8.8 1.6 1.7.3-1.2 1.2.3 1.7-1.6-.8-1.6.8.3-1.7-1.2-1.2 1.7-.3Z" />
  </svg>
);

/* Leadership & organisational development: org chart */
const LeadershipIcon = (
  <svg {...iconProps}>
    <circle cx="12" cy="5" r="2.8" />
    <path d="M12 7.8V11M5 15.5V11h14v4.5" />
    <circle cx="5" cy="18.2" r="2.6" />
    <circle cx="12" cy="18.2" r="2.6" />
    <circle cx="19" cy="18.2" r="2.6" />
    <path d="M12 11v4.6" />
  </svg>
);

const expertise: { icon: ReactNode; tone: string; title: string; text: string }[] = [
  { icon: StrategyIcon, tone: "terra", title: "Business Strategy & Enterprise Development", text: "Turning business ideas into structured, viable and sustainable enterprises." },
  { icon: SystemsIcon, tone: "forest", title: "Business Operations & Systems", text: "Building the operational foundations that help businesses scale sustainably." },
  { icon: EventsIcon, tone: "ink", title: "Events, Entertainment & Hospitality", text: "Strategic and operational perspectives for events and hospitality." },
  { icon: LeadershipIcon, tone: "warm", title: "Leadership & Organisational Development", text: "Helping leaders build teams, structures and systems that execute." },
];

/* Client logos for the sliding strip.
   Drop each logo file into /public/images/clients/ and update name + logo here. */
const clients = [
  { name: "Client 1", logo: "/images/logo-3.png" },
  { name: "Client 2", logo: "/images/logo-1.png" },
  { name: "Client 3", logo: "/images/logo-2.png" },
  { name: "Client 4", logo: "/images/logo-4.png" },
  { name: "Client 5", logo: "/images/logo-5.png" },
  { name: "Client 6", logo: "/images/logo-6.png" },
];

/* With only 4 logos, repeat them so a single group is wider than the screen.
   The strip then loops with no empty gap. */
const clientLoop = [...clients, ...clients, ...clients, ...clients];

const chapters = [
  { number: "01", kicker: "Operations & Systems", title: "The Strategist", summary: "Structuring workflows, governance and scalable operating systems.", href: "/about", image: "/images/img3.jpg", alt: "Ella Chuku advising on business operations and strategy" },
  { number: "02", kicker: "Events & Entertainment", title: "The Consultant", summary: "Leading production and experiential delivery through A2Z Events.", href: "/about", image: "/images/img4.jpg", alt: "Ella Chuku overseeing events and entertainment execution" },
  { number: "03", kicker: "Spaces & Hospitality", title: "The Venue Expert", summary: "Managing high-traffic venues with disciplined standards.", href: "/about", image: "/images/img5.jpg", alt: "Ella Chuku in a venue management setting" },
  { number: "04", kicker: "Speaking & Advisory", title: "The Voice", summary: "Keynotes, workshops and executive guidance.", href: "/speaking", image: "/images/img6.jpg", alt: "Ella Chuku speaking and advising leaders" },
];

const stats = [
  { target: 20, suffix: "+", label: "Years in leadership & execution", duration: 1300 },
  { target: 500, suffix: "+", label: "Events & activations delivered", duration: 1600 },
  { target: 120, suffix: "+", label: "Businesses & teams structured", duration: 1500 },
  { target: 10, suffix: "+", label: "Venues managed", duration: 1200 },
];

const galleryFrames = [
  { slot: "lead", src: "/images/gallery-1.jpg", alt: "Ella Chuku portrait — lead frame", position: "center top", sizes: "(max-width: 860px) 100vw, 52vw" },
  { slot: "side-top", src: "/images/gallery-2.jpg", alt: "Ella Chuku — executive portrait", position: "center top", sizes: "(max-width: 860px) 100vw, 46vw" },
  { slot: "side-bottom", src: "/images/gallery-3.jpg", alt: "Ella Chuku — strategy and collaboration frame", position: "center top", sizes: "(max-width: 860px) 100vw, 46vw" },
  { slot: "row-left", src: "/images/gallery-4.jpg", alt: "Ella Chuku — editorial detail frame", position: "center", sizes: "(max-width: 860px) 100vw, 50vw" },
  { slot: "row-right", src: "/images/gallery-5.jpg", alt: "Ella Chuku — in conversation and leadership", position: "center top", sizes: "(max-width: 860px) 100vw, 50vw" },
];

const talks = [
  "Beyond the Idea: Building Businesses That Actually Work",
  "The Business Behind the Business: Why Systems Matter",
  "From Chaos to Control: Mastering Business Operations",
  "The Founder Must Evolve: From Doing Everything to Leading a Business",
];

const orgProfiles = [
  {
    key: "A2Z",
    name: "A2Z Events (All To Zilch Events)",
    role: "Principal Consultant",
    tagline: "Events, entertainment & hospitality consulting",
    text: "Strategic and operational perspectives on the business of events, entertainment and hospitality, with a focus on the systems, management structures and customer experiences that keep events and venues running well.",
    focus: ["Production planning", "Run-of-show discipline", "Vendor & timeline control", "Venue readiness"],
    ella: "Leads strategic and operational consulting across events, entertainment and hospitality.",
  },
  {
    key: "Future Now",
    name: "Future Now Innovations & Concepts",
    role: "Managing Partner",
    tagline: "Strategic leadership & sustainable business development",
    text: "Where Ella’s commitment to strategic thinking, operational efficiency and sustainable business development comes together, helping leaders build enterprises designed not just to start, but to last.",
    focus: ["Strategic thinking", "Operational efficiency", "Sustainable growth"],
    ella: "Drives strategic leadership and guides organisations toward structure that lasts.",
  },
];

const tiltedPillars = [
  { label: "Business Operations Strategy", tone: "sand", rot: "-4deg", offsetX: "-10px", align: "center" },
  { label: "Events & Entertainment Consulting", tone: "terra", rot: "3deg", offsetX: "14px", align: "center" },
  { label: "Venue Management", tone: "forest", rot: "-5deg", offsetX: "-16px", align: "center" },
  { label: "Systems Development", tone: "ink", rot: "4deg", offsetX: "12px", align: "center" },
];

/* Pill card — rendered twice: under the hero image on mobile,
   and in the stack band on desktop. CSS shows only one at a time. */
function PillCard() {
  return (
    <div className="stack-stage">
      <div className="stack-cluster">
        {tiltedPillars.map((pill, idx) => (
          <div
            key={pill.label}
            className="stack-pill-slot"
            style={{ justifyContent: pill.align, zIndex: idx + 1 }}
          >
            <span
              className={`stack-pill stack-pill-${pill.tone}`}
              style={
                {
                  "--pill-x": pill.offsetX,
                  "--pill-rot": pill.rot,
                } as CSSProperties
              }
            >
              {pill.label}
            </span>
          </div>
        ))}
      </div>

      <div className="stack-logo-slot">
        <img src="/images/logo-2.svg" alt="Ella Chuku" className="stack-logo-img" />
      </div>
    </div>
  );
}

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="hero home-hero-kit" aria-labelledby="home-hero-heading">
        <div className="wrap home-hero-kit-grid">
          <div className="home-hero-kit-copy">
            <span className="home-hero-kit-eyebrow">Practising Since 2007</span>

            <h1 id="home-hero-heading" className="home-hero-kit-name">
              <span className="hero-mask">
                <span className="hero-mask-inner">{site.name}</span>
              </span>
            </h1>

            <p className="home-hero-kit-mantra">
              Build with structure. Lead with strategy. Grow with systems.
            </p>

            <div className="btns home-hero-kit-actions">
              <Link className="btn solid" href="/about">About Ella</Link>
              <Link className="btn ghost" href="/speaking#book">Invite Ella to speak</Link>

              <span className="hero-bubble hero-bubble-lg" aria-hidden="true" />
              <span className="hero-bubble hero-bubble-md" aria-hidden="true" />
              <span className="hero-bubble hero-bubble-sm" aria-hidden="true" />
            </div>
          </div>

          <div className="home-hero-kit-visual">
            <div className="portrait home-hero-kit-portrait hero-cutout">
  <div className="hero-cutout-frame">
    <Image
  src="/images/hero2.webp"
  alt={`Portrait of ${site.name}`}
  fill
  priority
  quality={95}
  sizes="(max-width: 700px) 250vw, 1400px"
  className="hero-cutout-img"
  style={{ objectFit: "contain", objectPosition: "center top" }}
/>
  </div>
</div>
 

            {/* Desktop only — hidden on mobile via CSS */}
            <div className="home-hero-kit-card">
  <span className="hero-card-eyebrow">Business Operations and Events Strategist</span>
  <p className="hero-card-desc">
    specialising in systems development, venue management, and business growth.
  </p>
</div>

            {/* Mobile only — sits directly under the hero image */}
            <div className="hero-pill-mobile">
              <PillCard />
            </div>
          </div>
        </div>
      </section>

      {/* Tilted Pill Cluster Band (hidden on mobile via CSS) */}
      <section className="stack-band ruled" aria-label="Core practice pillars">
        <div className="wrap stack-band-inner">
          <Reveal className="stack-band-copy">
            <span className="home-ledger-kicker">Systems. People. Process. Execution.</span>
            <h2>Every moving part, aligned.</h2>
            <p>
              Strategy, operations, live events and venue discipline rarely work in isolation. Ella connects how a business is structured with how it performs every day.
            </p>
          </Reveal>

          <Reveal variant="fade" className="stack-stage-wrap" index={1}>
            <PillCard />
          </Reveal>
        </div>
      </section>

      {/* Intro + story */}
      <section className="editorial-story">
        <div className="wrap editorial-grid">
          <Reveal variant="image" className="editorial-media">
            <Image
              src="/images/img2.jpg"
              alt="Ella Chuku — Business Operations Strategist and Consultant"
              fill
              sizes="(max-width: 900px) 100vw, 42vw"
              style={{ objectFit: "cover", objectPosition: "center top" }}
            />
          </Reveal>
          <Reveal className="editorial-content" index={1}>
            <h2>Professional Summary</h2>
            <p className="drop-cap">
              Ella Chuku is a seasoned Event Operations and Venue Management Professional with over 20 years of experience managing large-scale corporate, entertainment, institutional and international events.
She specialises in venue and facility management, event planning, logistics, project coordination, vendor management, stakeholder engagement and team leadership. Her experience includes major events such as The Headies Awards, MTN at 10, Mark Zuckerberg and Sundar Pichai’s visits to Lagos, and the EU-Nigeria Business Summit.
            </p>
            <p>
              She has worked with prominent venues including Landmark Centre, The National Theatre, Hard Rock Lagos and the International Conference Centre, Awka.
Ella is recognised for her strong organisational leadership, strategic coordination and commitment to operational excellence, ensuring seamless event execution and exceptional venue management.
            </p>
            <div className="btns">
              <Link className="btn solid" href="/about">Read Ella’s profile</Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Clients — auto-sliding logo strip */}
      <section className="clients-band" aria-label="Clients and partners">
        <div className="wrap">
          <Reveal className="clients-head">
            <h2>Trusted by brands</h2>
          </Reveal>
        </div>
        <div className="clients-marquee">
          <div className="clients-track">
            <ul className="clients-group">
              {clientLoop.map((c, i) => (
                <li className="client-logo" key={`a-${i}`}>
                  <img src={c.logo} alt={c.name} loading="lazy" />
                </li>
              ))}
            </ul>
            <ul className="clients-group" aria-hidden="true">
              {clientLoop.map((c, i) => (
                <li className="client-logo" key={`b-${i}`}>
                  <img src={c.logo} alt="" loading="lazy" />
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Expertise */}
      <section>
        <div className="wrap">
          <Reveal className="home-kit-head">
            <div>
              <span className="home-ledger-kicker">Where Experience Meets Strategy</span>
              <h2>Areas of expertise</h2>
            </div>
          </Reveal>
          <div className="grid4 home-kit-grid4">
            {expertise.map((s, i) => (
              <Reveal as="article" className="svc home-kit-svc" key={s.title} index={i} step={110}>
                <span className={`home-kit-icon home-kit-icon-${s.tone}`}>{s.icon}</span>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Chapters */}
      <section className="chapters-band ruled">
        <div className="wrap">
          <Reveal className="chapters-head">
            <h2>One career, multiple disciplines of impact.</h2>
          </Reveal>
          <div className="chapters-grid">
            {chapters.map((ch, i) => (
              <article className="chapter-item" key={ch.title}>
                <Reveal variant="image" index={i % 2}>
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
                </Reveal>
                <Reveal className="chapter-body" index={(i % 2) + 1}>
                  <h3><Link className="chapter-title-link" href={ch.href}>{ch.title}</Link></h3>
                  <div className="chapter-kicker">{ch.kicker}</div>
                  <p className="chapter-summary">{ch.summary}</p>
                </Reveal>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* By the numbers */}
      <section className="by-numbers ruled">
        <div className="wrap">
          <p className="by-num-kicker">By the numbers</p>
          <Reveal variant="fade" className="by-num-grid">
            {stats.map((st) => (
              <CountUpStat
                key={st.label}
                target={st.target}
                suffix={st.suffix}
                label={st.label}
                duration={st.duration}
              />
            ))}
          </Reveal>
        </div>
      </section>

      {/* Organisations */}
      <section className="ruled">
        <div className="wrap">
          <Reveal className="home-kit-head">
            <div>
              <span className="home-ledger-kicker">Leadership &amp; Practice</span>
              <h2>Organisations</h2>
              <p className="org-lead">
                Two practices, one standard of execution: structure, strategy and systems applied across events, hospitality and enterprise.
              </p>
            </div>
            <Link className="btn ghost-dark" href="/about#organisations">View leadership profile</Link>
          </Reveal>

          <div className="org-grid">
            {orgProfiles.map((o, i) => {
              const href = organisations.find((x) => x.name.includes(o.key))?.href;
              return (
                <Reveal as="article" className="org-panel" key={o.name} index={i}>
                  <h3>{o.name}</h3>
                  <div className="org-role">{o.role}</div>
                  <p className="org-tagline">{o.tagline}</p>
                  <p className="org-text">{o.text}</p>

                  <ul className="chips org-chips" aria-label={`${o.name} focus areas`}>
                    {o.focus.map((f) => (
                      <li key={f}>{f}</li>
                    ))}
                  </ul>

                  <dl className="org-ella">
                    <dt>Ella’s role</dt>
                    <dd>{o.ella}</dd>
                  </dl>

                  <div className="org-link">
                    {href ? (
                      <a href={href} target="_blank" rel="noopener noreferrer">Visit website →</a>
                    ) : (
                      <Link href="/contact">Enquire about {o.key} →</Link>
                    )}
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Portrait gallery */}
      <section className="portrait-gallery ruled">
        <div className="wrap">
          <Reveal className="gallery-head">
            <h2>The Portrait Gallery</h2>
            <span className="gallery-label">Selected frames</span>
          </Reveal>
          <div className="gallery-mosaic">
            {galleryFrames.map((frame, i) => (
              <Reveal
                as="figure"
                variant="image"
                className={`gallery-frame gallery-${frame.slot}`}
                key={frame.slot}
                index={i}
                step={110}
              >
                <Image
                  src={frame.src}
                  alt={frame.alt}
                  fill
                  sizes={frame.sizes}
                  className="gallery-img"
                  style={{ objectFit: "cover", objectPosition: frame.position }}
                />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Speaking */}
      <section className="speaking-band">
        <div className="wrap">
          <div className="two">
            <Reveal>
              <span className="home-kit-speak-kicker">Keynotes &amp; Workshops</span>
              <h2>Ideas that bring structure to ambition.</h2>
            </Reveal>
            <Reveal index={1}>
              <p>Practical insights on business structure, operational excellence and sustainable growth.</p>
              <div className="btns">
                <Link className="btn solid" href="/speaking">Explore all topics</Link>
                <Link className="btn ghost" href="/speaking#book">Invite Ella to speak</Link>
              </div>
            </Reveal>
          </div>
          <div className="home-kit-talks">
            {talks.map((t, i) => (
              <Reveal as="article" className="home-kit-talk-card" key={t} index={i % 2} step={110}>
                <span>TOPIC 0{i + 1}</span>
                <h3>{t}</h3>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Media (only if there's data) */}
      {mediaFeatures.length > 0 && (
        <section className="home-press-band">
          <div className="wrap">
            <Reveal className="home-ledger-top">
              <div>
                <span className="home-ledger-kicker">Press &amp; Perspectives</span>
                <h2>Media &amp; insights</h2>
              </div>
              <Link className="btn ghost-dark" href="/media">View all</Link>
            </Reveal>
            <div className="cards">
              {mediaFeatures.slice(0, 3).map((m, i) => (
                <Reveal
                  as="a"
                  className="card"
                  key={m.href}
                  index={i}
                  href={m.href}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <div className="role">{m.platform}</div>
                  <h3>{m.title}</h3>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Books (only if there's data) */}
      {products.length > 0 && (
        <section className="ruled home-ledger-band">
          <div className="wrap">
            <Reveal className="home-ledger-top">
              <div>
                <span className="home-ledger-kicker">Publications &amp; Tools</span>
                <h2>Books &amp; resources</h2>
              </div>
              <Link className="btn ghost-dark" href="/books">Visit the store</Link>
            </Reveal>
            <div className="cards">
              {products.slice(0, 3).map((p, i) => (
                <Reveal key={p.slug} index={i}>
                  <Link className="card" href={`/books/${p.slug}`}>
                    <h3>{p.name}</h3>
                    <p>{p.description}</p>
                    <span className="role">{p.price}</span>
                  </Link>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      <Cta
  title="Have a project, speaking invitation or partnership in mind?"
  buttons={[{ href: "/contact", label: "Work with Ella" }]}
/>
    </>
  );
}