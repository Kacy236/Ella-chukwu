import Link from "next/link";
import Image from "next/image";
import { site, services, organisations, mediaFeatures, products } from "@/lib/content";
import { Cta } from "@/components/Parts";
import CountUpStat from "@/components/CountUpStat";

const chapters = [
  {
    number: "01",
    kicker: "Operations & Systems",
    title: "The Strategist",
    summary: "Structuring workflows, governance and scalable operating systems for growing businesses.",
    href: "/about",
    image: "/images/img3.jpg",
    alt: "Ella Chuku advising on business operations and strategy",
  },
  {
    number: "02",
    kicker: "Events & Entertainment",
    title: "The Consultant",
    summary: "Leading high-stakes production, experiential delivery and entertainment direction through A2Z Events.",
    href: "/about",
    image: "/images/img4.jpg",
    alt: "Ella Chuku overseeing events and entertainment execution",
  },
  {
    number: "03",
    kicker: "Spaces & Hospitality",
    title: "The Venue Expert",
    summary: "Managing high-traffic venues with disciplined crowd flow, vendor coordination and standards.",
    href: "/about",
    image: "/images/img5.jpg",
    alt: "Ella Chuku in a venue management setting",
  },
  {
    number: "04",
    kicker: "Speaking & Advisory",
    title: "The Voice",
    summary: "Keynotes, workshops and executive guidance on turning ambition into repeatable execution.",
    href: "/speaking",
    image: "/images/img6.jpg",
    alt: "Ella Chuku speaking and advising leaders",
  },
];

const stats = [
  { target: 15, suffix: "+", label: "Years in leadership & execution", duration: 1300 },
  { target: 500, suffix: "+", label: "Events & activations delivered", duration: 1600 },
  { target: 120, suffix: "+", label: "Businesses & teams structured", duration: 1500 },
];

const galleryFrames = [
  {
    slot: "lead",
    src: "/images/gallery-1.jpg",
    alt: "Ella Chuku portrait — lead frame",
    position: "center top",
    sizes: "(max-width: 860px) 100vw, 52vw",
  },
  {
    slot: "side-top",
    src: "/images/gallery-2.jpg",
    alt: "Ella Chuku — executive portrait",
    position: "center top",
    sizes: "(max-width: 860px) 100vw, 46vw",
  },
  {
    slot: "side-bottom",
    src: "/images/gallery-3.jpg",
    alt: "Ella Chuku — strategy and collaboration frame",
    position: "center top",
    sizes: "(max-width: 860px) 100vw, 46vw",
  },
  {
    slot: "row-left",
    src: "/images/gallery-4.jpg",
    alt: "Ella Chuku — editorial detail frame",
    position: "center",
    sizes: "(max-width: 860px) 100vw, 50vw",
  },
  {
    slot: "row-right",
    src: "/images/gallery-5.jpg",
    alt: "Ella Chuku — in conversation and leadership",
    position: "center top",
    sizes: "(max-width: 860px) 100vw, 50vw",
  },
];

export default function Home() {
  return (
    <>
      <section className="hero home-hero" aria-labelledby="home-hero-heading">
        <div className="wrap home-hero-grid">
          <div className="home-hero-copy">
            <span className="home-hero-kicker">Operations · Events · Venues · Systems</span>
            <h1 id="home-hero-heading">{site.name}</h1>

            <ul className="home-hero-roles" aria-label="Roles and specialisations">
              {site.titles.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>

            <p className="tag home-hero-tag">{site.tagline}</p>

            <div className="btns home-hero-btns">
              <Link className="btn solid" href="/about">About Ella</Link>
              <Link className="btn ghost" href="/speaking#book">Invite Ella to speak</Link>
            </div>

            <dl className="home-hero-strip">
              <div>
                <dt>Experience</dt>
                <dd>15+ Years</dd>
              </div>
              <div>
                <dt>Principal Consultant</dt>
                <dd>A2Z Events</dd>
              </div>
              <div>
                <dt>Managing Partner</dt>
                <dd>Future Now Innovations</dd>
              </div>
            </dl>
          </div>

          <div className="home-hero-visual">
            <div className="portrait home-hero-portrait">
              <Image
                src="/images/img1.jpg"
                alt="Professional portrait of Ella Chuku"
                fill
                priority
                sizes="(max-width: 860px) 100vw, 42vw"
                className="home-hero-img"
                style={{ objectFit: "cover", objectPosition: "center top" }}
              />
              <div className="home-hero-caption">
                <span>{site.name}</span>
                <small>Strategy, Operations &amp; Execution</small>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="intro">
        <div className="wrap two">
          <h2>Building businesses requires more than ambition.</h2>
          <div>
            <p>It requires structure, systems and the ability to execute.</p>
            <p>Ella Chuku works with businesses and organisations to strengthen operations, develop effective systems and create the foundations for sustainable growth.</p>
          </div>
        </div>
      </section>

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
            <h2>More than a title. A standard of execution.</h2>
            <p className="drop-cap">
              Ella Chuku brings over fifteen years of hands-on leadership across business operations, events, entertainment and venue management — helping organisations turn complex ideas into disciplined, repeatable realities.
            </p>
            <p>
              As Principal Consultant at A2Z Events and Managing Partner at Future Now Innovations &amp; Concepts, she works closely with founders, institutions and executive teams to eliminate operational friction, build scalable frameworks and lead high-stakes projects from concept to delivery.
            </p>
            <p className="editorial-sig">— {site.name}</p>
          </div>
        </div>
      </section>

      <section className="profile">
        <div className="wrap two alt">
          <ul className="facts">
            <li>15+ years<small>Professional experience</small></li>
            <li>Principal Consultant<small>A2Z Events (All To Zilch Events)</small></li>
            <li>Managing Partner<small>Future Now Innovations &amp; Concepts</small></li>
          </ul>
          <div>
            <h2>Professional profile</h2>
            <p className="mt">Ella Chuku is a Business Operations Strategist, Events &amp; Entertainment Consultant, Venue Management Expert and Systems Development Specialist, with leadership across business operations, events, entertainment and venue management.</p>
            <div className="btns"><Link className="btn solid" href="/about">Read Ella’s profile</Link></div>
          </div>
        </div>
      </section>

      <section>
        <div className="wrap">
          <h2>Areas of expertise</h2>
          <div className="grid4">
            {services.map((s) => (
              <article className="svc" key={s.title}>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="chapters-band ruled">
        <div className="wrap">
          <div className="chapters-head">
            <h2>One career, multiple disciplines of impact.</h2>
            <p>Each discipline stands on its own — together they form a complete body of work. Step into any of them.</p>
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
                  <h3>
                    <Link className="chapter-title-link" href={ch.href}>{ch.title}</Link>
                  </h3>
                  <div className="chapter-kicker">{ch.kicker}</div>
                  <p className="chapter-summary">{ch.summary}</p>
                  <Link className="chapter-link" href={ch.href}>
                    Enter this chapter <span className="chapter-arrow" aria-hidden="true">→</span>
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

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

      <section>
        <div className="wrap">
          <h2>Organisations</h2>
          <div className="cards">
            {organisations.map((o) => (
              <article className="card" key={o.name}>
                <h3>{o.name}</h3>
                <div className="role">{o.role}</div>
                {o.description ? <p>{o.description}</p> : <p className="muted">Approved description to be added.</p>}
                {o.href && <a href={o.href} target="_blank" rel="noopener noreferrer">Visit website</a>}
              </article>
            ))}
          </div>
        </div>
      </section>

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

      <section className="speaking-band">
        <div className="wrap two">
          <h2>Ideas that bring structure to ambition.</h2>
          <div>
            <p>Ella shares practical insights on business structure, operational excellence, systems development and sustainable growth.</p>
            <div className="btns"><Link className="btn solid" href="/speaking">Explore speaking</Link></div>
          </div>
        </div>
      </section>

      <section className="ruled home-ledger-band">
        <div className="wrap">
          <div className="home-ledger-top">
            <div>
              <span className="home-ledger-kicker">Press &amp; Perspectives</span>
              <h2>Media &amp; insights</h2>
            </div>
            <Link className="btn ghost-dark" href="/media">View all media &amp; insights</Link>
          </div>

          {mediaFeatures.length === 0 ? (
            <div className="home-ledger-split">
              <div className="home-ledger-rows">
                <div className="home-ledger-row">
                  <span className="home-ledger-idx">01</span>
                  <div className="home-ledger-body">
                    <strong>Verified features &amp; interviews</strong>
                    <p>Press coverage, podcasts, and interviews will appear here as they are published.</p>
                  </div>
                  <Link className="home-ledger-go" href="/media">Media page →</Link>
                </div>

                <div className="home-ledger-row">
                  <span className="home-ledger-idx">02</span>
                  <div className="home-ledger-body">
                    <strong>Articles &amp; operational insights</strong>
                    <p>Approved essays and leadership notes will appear here when released.</p>
                  </div>
                  <Link className="home-ledger-go" href="/media#insights">Insights →</Link>
                </div>
              </div>

              <aside className="home-ledger-aside">
                <span className="home-ledger-aside-tag">PRESS DESK</span>
                <h3>Interviews &amp; commentary</h3>
                <p>Available for panels, podcasts, and editorial features on operations, events, venues, and systems.</p>
                <Link className="btn solid" href="/contact?type=Media">Media enquiries</Link>
              </aside>
            </div>
          ) : (
            <div className="cards">
              {mediaFeatures.slice(0, 3).map((m) => (
                <a className="card" key={m.href} href={m.href} target="_blank" rel="noopener noreferrer">
                  <div className="role">{m.platform}</div>
                  <h3>{m.title}</h3>
                </a>
              ))}
            </div>
          )}
        </div>
      </section>

      <section className="ruled home-ledger-band">
        <div className="wrap">
          <div className="home-ledger-top">
            <div>
              <span className="home-ledger-kicker">Publications &amp; Tools</span>
              <h2>Books &amp; resources</h2>
            </div>
            <Link className="btn ghost-dark" href="/books">Visit the store</Link>
          </div>

          {products.length === 0 ? (
            <div className="home-ledger-split">
              <div className="home-ledger-rows">
                <div className="home-ledger-row">
                  <span className="home-ledger-idx">01</span>
                  <div className="home-ledger-body">
                    <strong>Store opening soon</strong>
                    <p>Books, publications, digital products, and workbooks will be listed here once live.</p>
                  </div>
                  <Link className="home-ledger-go" href="/books">Storefront →</Link>
                </div>

                <div className="home-ledger-row">
                  <span className="home-ledger-idx">02</span>
                  <div className="home-ledger-body">
                    <strong>Direct product &amp; workshop enquiries</strong>
                    <p>Reach out for team sessions, bulk requests, or release updates.</p>
                  </div>
                  <Link className="home-ledger-go" href="/contact">Contact →</Link>
                </div>
              </div>

              <aside className="home-ledger-aside home-ledger-aside-forest">
                <span className="home-ledger-aside-tag">RESOURCE LIBRARY</span>
                <h3>Practical frameworks</h3>
                <p>Built around structured operations, event execution, venue standards, and systems thinking.</p>
                <Link className="btn ghost" href="/books">Explore resources</Link>
              </aside>
            </div>
          ) : (
            <div className="cards">
              {products.slice(0, 3).map((p) => (
                <Link className="card" key={p.slug} href={`/books/${p.slug}`}>
                  <h3>{p.name}</h3>
                  <p>{p.description}</p>
                  <span className="role">{p.price}</span>
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>

      <Cta
        title="Have a project, speaking invitation or partnership in mind?"
        buttons={[
          { href: "/contact", label: "Work with Ella" },
          { href: "/contact", label: "Contact Ella" },
        ]}
      />
    </>
  );
}