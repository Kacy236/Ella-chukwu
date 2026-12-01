import Link from "next/link";
import Image from "next/image";
import { site, organisations, mediaFeatures, products } from "@/lib/content";
import { Cta } from "@/components/Parts";
import CountUpStat from "@/components/CountUpStat";

const expertise = [
  { num: "01", title: "Business Strategy & Enterprise Development", text: "Turning business ideas into structured, viable and sustainable enterprises." },
  { num: "02", title: "Business Operations & Systems", text: "Building the operational foundations that help businesses scale sustainably." },
  { num: "03", title: "Events, Entertainment & Hospitality", text: "Strategic and operational perspectives for events and hospitality." },
  { num: "04", title: "Leadership & Organisational Development", text: "Helping leaders build teams, structures and systems that execute." },
];

const chapters = [
  { number: "01", kicker: "Operations & Systems", title: "The Strategist", summary: "Structuring workflows, governance and scalable operating systems.", href: "/about", image: "/images/img3.jpg", alt: "Ella Chuku advising on business operations and strategy" },
  { number: "02", kicker: "Events & Entertainment", title: "The Consultant", summary: "Leading production and experiential delivery through A2Z Events.", href: "/about", image: "/images/img4.jpg", alt: "Ella Chuku overseeing events and entertainment execution" },
  { number: "03", kicker: "Spaces & Hospitality", title: "The Venue Expert", summary: "Managing high-traffic venues with disciplined standards.", href: "/about", image: "/images/img5.jpg", alt: "Ella Chuku in a venue management setting" },
  { number: "04", kicker: "Speaking & Advisory", title: "The Voice", summary: "Keynotes, workshops and executive guidance.", href: "/speaking", image: "/images/img6.jpg", alt: "Ella Chuku speaking and advising leaders" },
];

const stats = [
  { target: 15, suffix: "+", label: "Years in leadership & execution", duration: 1300 },
  { target: 500, suffix: "+", label: "Events & activations delivered", duration: 1600 },
  { target: 120, suffix: "+", label: "Businesses & teams structured", duration: 1500 },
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

export default function Home() {
  return (
    <>
      {/* Hero */}
      {/* Hero */}
<section className="hero home-hero-kit" aria-labelledby="home-hero-heading">
  <div className="wrap home-hero-kit-grid">
    <div className="home-hero-kit-copy">
      <span className="home-hero-kit-eyebrow">Practising Since 2007</span>

      <h1 id="home-hero-heading" className="home-hero-kit-name">
        {site.name}
      </h1>

      <p className="home-hero-kit-mantra">
        Build with structure. Lead with strategy. Grow with systems.
      </p>

      <div className="btns home-hero-kit-actions">
        <Link className="btn solid" href="/about">About Ella</Link>
        <Link className="btn ghost" href="/speaking#book">Invite Ella to speak</Link>
      </div>
    </div>

    <div className="home-hero-kit-visual">
      <div className="portrait home-hero-kit-portrait">
        <Image
          src="/images/hero.jpg"
          alt={`Portrait of ${site.name}`}
          fill
          priority
          sizes="(max-width: 920px) 100vw, 40vw"
          className="home-hero-kit-img"
          style={{ objectFit: "cover", objectPosition: "center top" }}
        />
      </div>

      <div className="home-hero-kit-card">
        <div>
          <span>Principal Consultant</span>
          <strong>A2Z Events</strong>
        </div>
        <div>
          <span>Managing Partner</span>
          <strong>Future Now Innovations &amp; Concepts</strong>
        </div>
      </div>
    </div>
  </div>
</section>

      {/* Intro + story */}
      <section className="editorial-story">
        <div className="wrap editorial-grid">
          <div className="editorial-media">
            <Image
              src="/images/img2.jpg"
              alt="Ella Chuku — Business Operations Strategist and Consultant"
              fill
              sizes="(max-width: 900px) 100vw, 42vw"
              style={{ objectFit: "cover", objectPosition: "center top" }}
            />
          </div>
          <div className="editorial-content">
            <h2>Building businesses requires more than ambition.</h2>
            <p className="drop-cap">
              Since 2007, Ella Chuku has helped entrepreneurs and organisations identify operational gaps, establish effective systems and build enterprises designed not just to start, but to last.
            </p>
            <div className="btns">
              <Link className="btn solid" href="/about">Read Ella’s profile</Link>
            </div>
          </div>
        </div>
      </section>

      {/* Expertise */}
      <section>
        <div className="wrap">
          <div className="home-kit-head">
            <div>
              <span className="home-ledger-kicker">Where Experience Meets Strategy</span>
              <h2>Areas of expertise</h2>
            </div>
          </div>
          <div className="grid4 home-kit-grid4">
            {expertise.map((s) => (
              <article className="svc home-kit-svc" key={s.title}>
                <span className="home-kit-num">{s.num}</span>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Chapters */}
      <section className="chapters-band ruled">
        <div className="wrap">
          <div className="chapters-head">
            <h2>One career, multiple disciplines of impact.</h2>
          </div>
          <div className="chapters-grid">
            {chapters.map((ch) => (
              <article className="chapter-item" key={ch.title}>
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
                <div className="chapter-body">
                  <h3><Link className="chapter-title-link" href={ch.href}>{ch.title}</Link></h3>
                  <div className="chapter-kicker">{ch.kicker}</div>
                  <p className="chapter-summary">{ch.summary}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* By the numbers */}
      <section className="by-numbers ruled">
        <div className="wrap">
          <p className="by-num-kicker">By the numbers</p>
          <div className="by-num-grid">
            {stats.map((st) => (
              <CountUpStat
                key={st.label}
                target={st.target}
                suffix={st.suffix}
                label={st.label}
                duration={st.duration}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Organisations (only if there's data) */}
      {organisations.length > 0 && (
        <section className="ruled">
          <div className="wrap">
            <div className="home-kit-head">
              <div>
                <span className="home-ledger-kicker">Leadership &amp; Practice</span>
                <h2>Organisations</h2>
              </div>
              <Link className="btn ghost-dark" href="/about#organisations">View leadership profile</Link>
            </div>
            <div className="cards">
              {organisations.map((o) => (
                <article className="card" key={o.name}>
                  <h3>{o.name}</h3>
                  <div className="role">{o.role}</div>
                  {o.description && <p>{o.description}</p>}
                  {o.href && (
                    <a href={o.href} target="_blank" rel="noopener noreferrer">Visit website →</a>
                  )}
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Portrait gallery */}
      <section className="portrait-gallery ruled">
        <div className="wrap">
          <div className="gallery-head">
            <h2>The Portrait Gallery</h2>
            <span className="gallery-label">Selected frames</span>
          </div>
          <div className="gallery-mosaic">
            {galleryFrames.map((frame) => (
              <figure className={`gallery-frame gallery-${frame.slot}`} key={frame.slot}>
                <Image
                  src={frame.src}
                  alt={frame.alt}
                  fill
                  sizes={frame.sizes}
                  className="gallery-img"
                  style={{ objectFit: "cover", objectPosition: frame.position }}
                />
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* Speaking */}
      <section className="speaking-band">
        <div className="wrap">
          <div className="two">
            <div>
              <span className="home-kit-speak-kicker">Keynotes &amp; Workshops</span>
              <h2>Ideas that bring structure to ambition.</h2>
            </div>
            <div>
              <p>Practical insights on business structure, operational excellence and sustainable growth.</p>
              <div className="btns">
                <Link className="btn solid" href="/speaking">Explore all topics</Link>
                <Link className="btn ghost" href="/speaking#book">Invite Ella to speak</Link>
              </div>
            </div>
          </div>
          <div className="home-kit-talks">
            {talks.map((t, i) => (
              <article className="home-kit-talk-card" key={t}>
                <span>TOPIC 0{i + 1}</span>
                <h3>{t}</h3>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Media (only if there's data) */}
      {mediaFeatures.length > 0 && (
        <section className="home-press-band">
          <div className="wrap">
            <div className="home-ledger-top">
              <div>
                <span className="home-ledger-kicker">Press &amp; Perspectives</span>
                <h2>Media &amp; insights</h2>
              </div>
              <Link className="btn ghost-dark" href="/media">View all</Link>
            </div>
            <div className="cards">
              {mediaFeatures.slice(0, 3).map((m) => (
                <a className="card" key={m.href} href={m.href} target="_blank" rel="noopener noreferrer">
                  <div className="role">{m.platform}</div>
                  <h3>{m.title}</h3>
                </a>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Books (only if there's data) */}
      {products.length > 0 && (
        <section className="ruled home-ledger-band">
          <div className="wrap">
            <div className="home-ledger-top">
              <div>
                <span className="home-ledger-kicker">Publications &amp; Tools</span>
                <h2>Books &amp; resources</h2>
              </div>
              <Link className="btn ghost-dark" href="/books">Visit the store</Link>
            </div>
            <div className="cards">
              {products.slice(0, 3).map((p) => (
                <Link className="card" key={p.slug} href={`/books/${p.slug}`}>
                  <h3>{p.name}</h3>
                  <p>{p.description}</p>
                  <span className="role">{p.price}</span>
                </Link>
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