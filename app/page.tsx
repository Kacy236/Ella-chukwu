import Link from "next/link";
import Image from "next/image";
import { site, organisations, mediaFeatures, products } from "@/lib/content";
import { Cta, Empty } from "@/components/Parts";
import CountUpStat from "@/components/CountUpStat";

const kitExpertise = [
  {
    num: "01",
    title: "Business Strategy & Enterprise Development",
    text: "Helping entrepreneurs and business leaders translate business ideas into structured, viable and sustainable enterprises.",
  },
  {
    num: "02",
    title: "Business Operations & Systems Development",
    text: "Developing the operational foundations that enable businesses to function efficiently, maintain consistency and scale sustainably.",
  },
  {
    num: "03",
    title: "Events, Entertainment & Hospitality",
    text: "Bringing strategic and operational perspectives to the business of events, entertainment and hospitality.",
  },
  {
    num: "04",
    title: "Leadership & Organisational Development",
    text: "Helping business owners and organisational leaders build teams, structures and management systems that support effective execution.",
  },
];

const signatureTalks = [
  {
    code: "01",
    title: "Beyond the Idea: Building Businesses That Actually Work",
    summary:
      "The transition from entrepreneurial ambition to structured business execution.",
  },
  {
    code: "02",
    title: "The Business Behind the Business: Why Systems Matter",
    summary:
      "The importance of business systems, processes and operational structures in creating efficient and sustainable organisations.",
  },
  {
    code: "03",
    title: "From Chaos to Control: Mastering Business Operations",
    summary:
      "How business leaders can identify inefficiencies, strengthen internal processes and develop operational structures that improve organisational performance.",
  },
  {
    code: "04",
    title: "The Founder Must Evolve: Moving from Doing Everything to Leading a Business",
    summary:
      "The transition from being deeply involved in every business activity to becoming a leader who builds systems, empowers people and drives strategic growth.",
  },
];

const speakingPillars = [
  {
    label: "Strategic & Insightful",
    text: "Connects business ideas to the bigger picture of sustainable growth.",
  },
  {
    label: "Practical & Experience-Driven",
    text: "Transforms real-world business experience into actionable insights.",
  },
  {
    label: "Thought-Provoking & Action-Oriented",
    text: "Challenges perspectives and inspires meaningful action.",
  },
];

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
      <section className="hero home-hero-kit" aria-labelledby="home-hero-heading">
        <div className="wrap home-hero-kit-grid">
          <div className="home-hero-kit-copy">
            <span className="home-hero-kit-eyebrow">
              Practising Since 2007 · 15+ Years Experience
            </span>

            <h1 id="home-hero-heading" className="home-hero-kit-name">
              {site.name}
            </h1>

            <p className="home-hero-kit-mantra">
              Build with structure. Lead with strategy. Grow with systems.
            </p>

            <p className="tag home-hero-kit-tag">{site.tagline}</p>

            <ul className="home-hero-kit-roles" aria-label="Core roles">
              {site.titles.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>

            <div className="btns home-hero-kit-actions">
              <Link className="btn solid" href="/about">
                About Ella
              </Link>
              <Link className="btn ghost" href="/speaking#book">
                Invite Ella to speak
              </Link>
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
                <strong>A2Z Events (All To Zilch Events)</strong>
              </div>
              <div>
                <span>Managing Partner</span>
                <strong>Future Now Innovations &amp; Concepts</strong>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="intro">
        <div className="wrap two">
          <h2>Building businesses requires more than ambition.</h2>
          <div>
            <p>They require intentional structures, effective systems, strategic leadership and consistent execution.</p>
            <p>Since 2007, Ella Chuku has helped entrepreneurs, business leaders and organisations identify operational gaps, establish effective systems and build enterprises designed not just to start, but to last.</p>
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
              Ella Chuku brings over fifteen years of professional experience spanning business operations, enterprise development, hospitality and the events industry — helping organisations turn complex ideas into disciplined, repeatable realities.
            </p>
            <p>
              As Principal Consultant at A2Z Events (All To Zilch Events) and Managing Partner at Future Now Innovations &amp; Concepts, she works closely with founders, business leaders and teams to strengthen organisational structures and support long-term growth.
            </p>
            <p className="editorial-sig">— {site.name}</p>
          </div>
        </div>
      </section>

      <section className="profile">
        <div className="wrap two alt">
          <ul className="facts">
            <li>Since 2007<small>15+ years professional experience</small></li>
            <li>Principal Consultant<small>A2Z Events (All To Zilch Events)</small></li>
            <li>Managing Partner<small>Future Now Innovations &amp; Concepts</small></li>
          </ul>
          <div>
            <h2>Professional profile</h2>
            <p className="mt">Ella Chuku is a Business Operations Strategist, Events &amp; Entertainment Consultant, Venue Management Expert and Systems Development Specialist, with leadership across business operations, enterprise development, hospitality and events.</p>
            <div className="btns"><Link className="btn solid" href="/about">Read Ella’s profile</Link></div>
          </div>
        </div>
      </section>

      <section>
        <div className="wrap">
          <div className="home-kit-head">
            <div>
              <span className="home-ledger-kicker">Where Experience Meets Strategy</span>
              <h2>Areas of expertise</h2>
            </div>
            <p className="home-kit-sub">
              Ella’s professional expertise spans four interconnected disciplines.
            </p>
          </div>

          <div className="grid4 home-kit-grid4">
            {kitExpertise.map((s) => (
              <article className="svc home-kit-svc" key={s.title}>
                <span className="home-kit-num">{s.num}</span>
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

      <section className="ruled">
        <div className="wrap">
          <div className="home-kit-head">
            <div>
              <span className="home-ledger-kicker">Leadership &amp; Practice</span>
              <h2>Organisations</h2>
            </div>
            <Link className="btn ghost-dark" href="/about#organisations">
              View leadership profile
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
                <article className="card" key={o.name}>
                  <span className="home-kit-num">0{idx + 1}</span>
                  <h3>{o.name}</h3>
                  <div className="role">{o.role}</div>
                  {o.description ? (
                    <p>{o.description}</p>
                  ) : (
                    <p className="muted">
                      Approved organisation overview and links pending from Ella’s team.
                    </p>
                  )}
                  {o.href ? (
                    <a href={o.href} target="_blank" rel="noopener noreferrer">
                      Visit website →
                    </a>
                  ) : (
                    <Link href="/contact">Enquire about {o.name} →</Link>
                  )}
                </article>
              ))}
            </div>
          )}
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
        <div className="wrap">
          <div className="two">
            <div>
              <span className="home-kit-speak-kicker">Keynotes &amp; Workshops</span>
              <h2>Ideas that bring structure to ambition.</h2>
            </div>
            <div>
              <p>Ella shares practical insights on business structure, operational excellence, systems development and sustainable growth — challenging conventional approaches so leaders build organisations designed to last.</p>
              <div className="btns">
                <Link className="btn solid" href="/speaking">Explore all topics</Link>
                <Link className="btn ghost" href="/speaking#book">Invite Ella to speak</Link>
              </div>
            </div>
          </div>

          <div className="home-kit-talks">
            {signatureTalks.map((talk) => (
              <article className="home-kit-talk-card" key={talk.code}>
                <span>TOPIC {talk.code}</span>
                <h3>{talk.title}</h3>
                <p>{talk.summary}</p>
              </article>
            ))}
          </div>

          <div className="home-kit-pillars">
            {speakingPillars.map((p) => (
              <div className="home-kit-pillar" key={p.label}>
                <strong>{p.label}</strong>
                <span>{p.text}</span>
              </div>
            ))}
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