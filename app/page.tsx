import Link from "next/link";
import { HoursTable } from "@/components/HoursTable";
import { MapPanel } from "@/components/MapPanel";
import { ReviewList } from "@/components/ReviewList";
import { RatingBadge } from "@/components/Stars";
import { ADDRESS_ONE_LINE, BUSINESS, PHOTOS, WINDOW_BIKES } from "@/lib/business";
import { formatMoney } from "@/lib/format";
import { HOME_REVIEWS } from "@/lib/reviews";

const SERVICES = [
  {
    href: "/services#mot",
    book: "/book?service=mot",
    index: "01",
    title: "Motorcycle MOT",
    price: formatMoney(BUSINESS.motPrice),
    text: "Class 1 and Class 2, while you wait. The fee is the DVSA maximum and VAT is not added. One test at a time, so the slot you book is yours.",
  },
  {
    href: "/services#servicing",
    book: "/book?service=service",
    index: "02",
    title: "Servicing",
    price: "Quoted first",
    text: "Drop the bike off. We’ll tell you what it needs and what it costs before a spanner comes out for anything beyond the agreed work.",
  },
  {
    href: "/services#repairs",
    book: "/book?service=repair",
    index: "03",
    title: "Repairs",
    price: "Quoted first",
    text: "Brakes, starting, a mirror, a battery, something that doesn’t feel right. Describe it when you book and we’ll ring you with a price.",
  },
];

export default function HomePage() {
  return (
    <>
      <section className="hero">
        <div className="hero-copy">
          <p className="kicker">Acton · W3 · West London</p>
          <h1>The Vale workshop for MOTs, servicing and repairs.</h1>
          <p className="lede">
            W3 Motorcycles is the bike and scooter workshop at 12–14 The Vale. Book a test or a
            drop-off online. The MOT is {formatMoney(BUSINESS.motPrice)}, you pay at the shop, and
            nothing else gets done until you’ve heard the price.
          </p>
          <div className="hero-actions">
            <Link className="btn btn-primary" href="/book">
              Book a slot
            </Link>
            <a className="btn btn-ghost" href={`tel:${BUSINESS.mobileTel}`}>
              Call {BUSINESS.mobileDisplay}
            </a>
          </div>
          <RatingBadge />
        </div>
        <figure className="hero-photo">
          <img
            src={`${process.env.NEXT_PUBLIC_BASE_PATH || ""}${PHOTOS.shopfront.src}`}
            alt={PHOTOS.shopfront.alt}
            width={PHOTOS.shopfront.width}
            height={PHOTOS.shopfront.height}
          />
          <figcaption>The shop on The Vale. The blue plate is the DVSA vehicle testing station sign.</figcaption>
        </figure>
      </section>

      <section className="section" id="services">
        <div className="section-head">
          <p className="kicker">What we do</p>
          <h2>Three jobs. One diary.</h2>
        </div>
        <div className="service-list">
          {SERVICES.map((service) => (
            <article key={service.index}>
              <span>{service.index}</span>
              <div>
                <h3>
                  <Link href={service.href}>{service.title}</Link>
                </h3>
                <p>{service.text}</p>
              </div>
              <div className="service-aside">
                <strong>{service.price}</strong>
                <Link href={service.book}>Book this</Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="section band">
        <div className="section-head">
          <p className="kicker">How booking works</p>
          <h2>Four steps, then you ride over.</h2>
        </div>
        <ol className="process">
          <li>
            <strong>Choose the job</strong>
            <p>MOT, service, or repair. Only the MOT has a set price.</p>
          </li>
          <li>
            <strong>Tell us the bike</strong>
            <p>Registration, make and model, and whether it will ride here.</p>
          </li>
          <li>
            <strong>Pick a real slot</strong>
            <p>The calendar uses the shop’s hours. A taken MOT slot disappears.</p>
          </li>
          <li>
            <strong>Leave your number</strong>
            <p>You get a reference on screen. Pay at 12–14 The Vale, not online.</p>
          </li>
        </ol>
        <p>
          <Link className="btn btn-primary" href="/book">
            Open the diary
          </Link>
        </p>
      </section>

      <section className="section">
        <div className="split">
          <div>
            <p className="kicker">Why riders come back</p>
            <h2>A workshop on the Uxbridge Road, not a call centre.</h2>
            <ul className="points">
              <li>
                <strong>The number on the fascia is the shop’s.</strong> {BUSINESS.mobileDisplay} is printed
                on the yellow sign and on the Google listing. The landline is {BUSINESS.landlineDisplay}.
              </li>
              <li>
                <strong>The MOT price is the legal cap.</strong> {formatMoney(BUSINESS.motPrice)} for
                a standard motorcycle, no VAT, and this site adds no booking fee. A sidecar test, if
                the ramp can take it, is capped at {formatMoney(BUSINESS.sidecarMotPrice)}.
              </li>
              <li>
                <strong>Repairs are priced before they start.</strong> Josh’s Google review describes
                a mirror being sorted, and the shop refusing money because it wasn’t a big job.
              </li>
              <li>
                <strong>{BUSINESS.rating.toFixed(1)} from {BUSINESS.reviewCount} Google reviews.</strong>{" "}
                That is not a perfect score. The critical ones are on the listing too.
              </li>
            </ul>
          </div>
          <div>
            <p className="kicker">In the window</p>
            <div className="bike-strip">
              {WINDOW_BIKES.map((bike) => (
                <figure key={bike.src}>
                  <img
                    src={`${process.env.NEXT_PUBLIC_BASE_PATH || ""}${bike.src}`}
                    width={bike.width}
                    height={bike.height}
                    alt={bike.alt}
                  />
                  <figcaption>{bike.alt.replace(" in the shop", "").replace(" on the workshop floor", "")}</figcaption>
                </figure>
              ))}
            </div>
            <p className="note">These are small pictures from the shop, shown at their own size.</p>
          </div>
        </div>
      </section>

      <section className="section" id="reviews">
        <div className="section-head">
          <p className="kicker">Google reviews</p>
          <h2>What people actually wrote.</h2>
          <p className="lede">
            These are published Google reviews, copied from directories that republish them. Star
            ratings for each one were not on those copies, so we haven’t guessed.{" "}
            <a href={BUSINESS.googleUrl}>Read all {BUSINESS.reviewCount} on Google.</a>
          </p>
        </div>
        <ReviewList reviews={HOME_REVIEWS} />
      </section>

      <section className="section visit" id="visit">
        <div>
          <p className="kicker">Find the workshop</p>
          <h2>{ADDRESS_ONE_LINE}</h2>
          <p>
            The Vale, where it meets the Uxbridge Road, in East Acton. {BUSINESS.stationNote} Straight
            down the A4020 from Ealing, Shepherd’s Bush or Park Royal.
          </p>
          <p className="visit-links">
            <a href={BUSINESS.directionsUrl}>Directions</a>
            <a href={`tel:${BUSINESS.mobileTel}`}>{BUSINESS.mobileDisplay}</a>
            <a href={`tel:${BUSINESS.landlineTel}`}>{BUSINESS.landlineDisplay}</a>
          </p>
          <HoursTable />
          <p className="note">Hours as published on Google. Bank holidays: ring first.</p>
        </div>
        <MapPanel />
      </section>

      <section className="section">
        <div className="section-head">
          <p className="kicker">Before you ride over</p>
          <h2>Short answers.</h2>
        </div>
        <div className="faqs">
          <details>
            <summary>How much is a motorcycle MOT?</summary>
            <p>
              {formatMoney(BUSINESS.motPrice)}. That is the maximum a test station can charge for a
              Class 1 or Class 2 motorcycle, and you do not pay VAT on the fee.{" "}
              <a href={BUSINESS.govMotFeesUrl}>The figures are on GOV.UK.</a> You pay at the workshop.
            </p>
          </details>
          <details>
            <summary>How long should I allow?</summary>
            <p>
              About 45 minutes if you are waiting. Slots are every half hour and the last one starts
              an hour before closing, so the test is done before the shop shuts.
            </p>
          </details>
          <details>
            <summary>What if it fails?</summary>
            <p>
              The tester writes down the defects. Any repair is a separate quote. Retest rules and
              fees are set by the DVSA; we’ll tell you on the day what applies to your bike. We don’t
              advertise a free retest because that policy isn’t published for this workshop.
            </p>
          </details>
          <details>
            <summary>Which bikes?</summary>
            <p>
              Scooters, 125s and larger road bikes. Reviews mention Vespas and a Triumph. This is not
              a main dealer. If you’re unsure the bike will fit the ramp, call first. The station is
              listed for Class 1 and Class 2 only.
            </p>
          </details>
        </div>
      </section>
    </>
  );
}
