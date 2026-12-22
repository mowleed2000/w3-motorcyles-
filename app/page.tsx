import Link from "next/link";
import { CountUp } from "@/components/CountUp";
import { Gallery } from "@/components/Gallery";
import { HeroFrame } from "@/components/HeroFrame";
import { Icon } from "@/components/Icons";
import { JsonLd } from "@/components/JsonLd";
import { Reveal } from "@/components/Reveal";
import { ReviewCarousel } from "@/components/ReviewCarousel";
import { ServiceGrid } from "@/components/ServiceGrid";
import { ADDRESS_ONE_LINE, BUSINESS, PHOTOS } from "@/lib/business";
import { FAQS, GALLERY, MOT_CHECKS, POSTS, SERVICE_CARDS } from "@/lib/content";
import { HoursTable } from "@/components/HoursTable";

const src = (path: string) => `${process.env.NEXT_PUBLIC_BASE_PATH || ""}${path}`;

const STEPS = [
  { n: "1", title: "Book your slot", line: "Book online, or call 07747 987017." },
  { n: "2", title: "Drop off your bike", line: "Service and parking are at the rear. There is a coffee bar inside while you wait." },
  { n: "3", title: "Ride away", line: "The MOT fee is £29.65. Any extra work is quoted before it starts." },
];

export default function HomePage() {
  return (
    <>
      <section className="hero-shop">
        <HeroFrame
          src={src(PHOTOS.shopfront.src)}
          alt="W3 Motorcycles shopfront at 12–14 The Vale, Acton"
          width={PHOTOS.shopfront.width}
          height={PHOTOS.shopfront.height}
        />
        <div className="hero-shop-copy">
          <p className="kicker">Acton, W3</p>
          <h1>Motorcycle MOT testing</h1>
          <span className="hairline" aria-hidden="true" />
          <p>12–14 The Vale. MOT £29.65. Sidecar MOT £37.80.</p>
          <div className="hero-actions">
            <Link className="btn btn-primary" href="/book">
              Book your MOT
            </Link>
            <a className="btn btn-ghost" href={`tel:${BUSINESS.mobileTel}`}>
              Call {BUSINESS.mobileDisplay}
            </a>
          </div>
        </div>
      </section>

      <div className="marquee" aria-label="Workshop services">
        <div className="marquee-track">
          {[...SERVICE_CARDS, ...SERVICE_CARDS].map((item, index) => (
            <span key={`${item.title}-${index}`}>{item.title}</span>
          ))}
        </div>
      </div>

      <section className="trust" aria-label="Workshop facts">
        <p>MOT £29.65</p>
        <p>Sidecar MOT £37.80</p>
        <p>Quote before work</p>
      </section>

      <section className="section">
        <Reveal>
          <div className="section-head">
            <p className="kicker">Services</p>
            <h2>What we do</h2>
            <p className="lede">MOT, servicing and repairs. Other work is priced on inspection.</p>
          </div>
        </Reveal>
        <ServiceGrid items={SERVICE_CARDS.slice(0, 6)} />
        <p className="section-more">
          <Link className="btn btn-ghost" href="/services">
            All services
          </Link>
        </p>
      </section>

      <section className="section band" id="why">
        <div className="section-head">
          <p className="kicker">Why choose us</p>
          <h2>A local workshop in W3</h2>
        </div>
        <div className="stats">
          <p>
            <strong>
              <CountUp value={BUSINESS.rating} decimals={1} />
            </strong>
            <span>Google rating</span>
          </p>
          <p>
            <strong>
              <CountUp value={BUSINESS.reviewCount} />
            </strong>
            <span>Google reviews</span>
          </p>
          <p>
            <strong>£29.65</strong>
            <span>MOT test fee</span>
          </p>
        </div>
        <p className="lede">
          A motorcycle MOT with a sidecar is £37.80.{" "}
          <a href={BUSINESS.googleUrl}>See all reviews on Google</a>
        </p>
      </section>

      <section className="section">
        <div className="section-head">
          <p className="kicker">How it works</p>
          <h2>Three steps</h2>
        </div>
        <ol className="steps-3">
          {STEPS.map((step, index) => (
            <Reveal key={step.title} className={`reveal-delay-${index + 1}`}>
              <li>
                <span className="step-num">{step.n}</span>
                <strong>{step.title}</strong>
                <span>{step.line}</span>
              </li>
            </Reveal>
          ))}
        </ol>
      </section>

      <section className="section band-soft">
        <div className="section-head">
          <p className="kicker">MOT</p>
          <h2>What is checked on your MOT</h2>
          <p className="lede">Class 1 and Class 2 motorcycle MOT checks, kept to the items that affect road safety.</p>
        </div>
        <ul className="check-grid">
          {MOT_CHECKS.map((item, index) => (
            <Reveal key={item.title} className={`reveal-delay-${(index % 4) + 1}`}>
              <li>
                <strong>{item.title}</strong>
                <span>{item.line}</span>
              </li>
            </Reveal>
          ))}
        </ul>
      </section>

      <section className="section visit-band">
        <div className="visit-layout">
          <div>
            <p className="kicker">Visit</p>
            <h2>Opening hours and location</h2>
            <p>{ADDRESS_ONE_LINE}</p>
            <p>
              <a href={`tel:${BUSINESS.mobileTel}`}>{BUSINESS.mobileDisplay}</a>
            </p>
            <p>Service and parking at the rear.</p>
            <HoursTable />
            <p>
              <a className="btn btn-ghost" href={BUSINESS.directionsUrl}>
                Directions
              </a>
            </p>
          </div>
          <img
            src={src("/images/shop/service-window.webp")}
            alt="A motorcycle outside the shop window"
            width={1200}
            height={900}
            loading="lazy"
            decoding="async"
          />
        </div>
      </section>

      <section className="section">
        <div className="section-head">
          <p className="kicker">The workshop</p>
          <h2>Bikes in and around the shop</h2>
        </div>
        <Gallery shots={GALLERY} />
      </section>

      <section className="section coffee band-soft">
        <Reveal>
          <div className="coffee-layout">
            <img
              src={src("/images/shop/coffee-bar.webp")}
              alt="The coffee bar inside the shop"
              width={1200}
              height={900}
              loading="lazy"
              decoding="async"
            />
            <div>
              <p className="kicker">While you wait</p>
              <h2>Grab a coffee while you wait</h2>
              <span className="hairline" aria-hidden="true" />
              <p>Step into our in-store coffee bar while your MOT or service is completed.</p>
            </div>
          </div>
        </Reveal>
      </section>

      <ReviewCarousel />

      <section className="section">
        <div className="section-head">
          <p className="kicker">Questions</p>
          <h2>Before you book</h2>
        </div>
        <div className="faqs">
          {FAQS.map((item) => (
            <details key={item.q}>
              <summary>{item.q}</summary>
              <p>{item.a}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="section band">
        <div className="section-head">
          <p className="kicker">Advice</p>
          <h2>Workshop notes</h2>
          <p className="lede">Short guides on MOTs, servicing and looking after a motorcycle.</p>
        </div>
        <div className="cards">
          {POSTS.slice(0, 3).map((post) => (
            <article key={post.slug} className="card">
              <Link href={`/blog/${post.slug}`} className="card-link">
                <img src={src(post.image)} alt="" width={post.width} height={post.height} loading="lazy" decoding="async" />
                <span className="card-body">
                  <h3>{post.title}</h3>
                  <span>{post.summary}</span>
                </span>
              </Link>
            </article>
          ))}
        </div>
        <p className="section-more">
          <Link className="btn btn-ghost" href="/blog">
            All advice
          </Link>
        </p>
      </section>

      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: FAQS.map((item) => ({
            "@type": "Question",
            name: item.q,
            acceptedAnswer: { "@type": "Answer", text: item.a },
          })),
        }}
      />
    </>
  );
}
