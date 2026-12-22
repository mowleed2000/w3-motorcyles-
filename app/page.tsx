import Link from "next/link";
import { CountUp } from "@/components/CountUp";
import { HeroFrame } from "@/components/HeroFrame";
import { Icon } from "@/components/Icons";
import { Reveal } from "@/components/Reveal";
import { ReviewCarousel } from "@/components/ReviewCarousel";
import { ServiceGrid } from "@/components/ServiceGrid";
import { BUSINESS, PHOTOS } from "@/lib/business";
import { GALLERY, POSTS, SERVICE_CARDS } from "@/lib/content";

const src = (path: string) => `${process.env.NEXT_PUBLIC_BASE_PATH || ""}${path}`;

const STEPS = [
  { icon: "book" as const, title: "Book", line: "Choose a time online." },
  { icon: "drop" as const, title: "Drop off", line: "Bring the bike to The Vale." },
  { icon: "ride" as const, title: "Ride away", line: "Collect it when the work is done." },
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
          <p>12–14 The Vale. Test fee £29.65.</p>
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
        <p>All makes</p>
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
          12–14 The Vale, Acton. East Acton station is about 0.6 miles away.{" "}
          <a href={BUSINESS.googleUrl}>See all reviews on Google</a>
        </p>
      </section>

      <section className="section">
        <div className="section-head">
          <p className="kicker">How it works</p>
          <h2>Three steps</h2>
        </div>
        <ol className="steps-3">
          {STEPS.map((step) => (
            <li key={step.title}>
              <Icon name={step.icon} />
              <strong>{step.title}</strong>
              <span>{step.line}</span>
            </li>
          ))}
        </ol>
      </section>

      <div className="gallery-wrap">
        <div className="gallery">
          {GALLERY.map((shot) => (
            <img key={shot.src} src={src(shot.src)} alt={shot.alt} width={800} height={600} />
          ))}
        </div>
      </div>

      <section className="section coffee">
        <Reveal>
          <div className="coffee-layout">
            <img
              src={src("/images/shop/coffee-bar.webp")}
              alt="The coffee bar inside the shop"
              width={1600}
              height={1200}
            />
            <div>
              <p className="kicker">While you wait</p>
              <h2>Grab a coffee while you wait</h2>
              <span className="hairline" aria-hidden="true" />
              <p>There is a coffee bar in the shop. Riders can pause there while an MOT or service is completed.</p>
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
          <details>
            <summary>How much is a motorcycle MOT?</summary>
            <p>£29.65, paid at the workshop. VAT is not charged on the test fee.</p>
          </details>
          <details>
            <summary>How long does it take?</summary>
            <p>Allow about 45 minutes if you are waiting.</p>
          </details>
          <details>
            <summary>How are repairs priced?</summary>
            <p>On inspection. We confirm the cost before any work begins.</p>
          </details>
        </div>
      </section>

      <section className="section">
        <div className="section-head">
          <p className="kicker">Advice</p>
          <h2>Workshop notes</h2>
          <p className="lede">Short guides on MOTs, servicing and looking after a motorcycle.</p>
        </div>
        <div className="cards">
          {POSTS.slice(0, 3).map((post) => (
            <article key={post.slug} className="card">
              <Link href={`/blog/${post.slug}`}>
                <img src={src(post.image)} alt={post.alt} width={800} height={600} />
              </Link>
              <div className="card-body">
                <h3>
                  <Link href={`/blog/${post.slug}`}>{post.title}</Link>
                </h3>
                <p>{post.summary}</p>
              </div>
            </article>
          ))}
        </div>
        <p className="section-more">
          <Link className="btn btn-ghost" href="/blog">
            All advice
          </Link>
        </p>
      </section>
    </>
  );
}
