import Link from "next/link";
import { HoursTable } from "@/components/HoursTable";
import { MapPanel } from "@/components/MapPanel";
import { ReviewList } from "@/components/ReviewList";
import { RatingBadge } from "@/components/Stars";
import { ADDRESS_ONE_LINE, BUSINESS, PHOTOS } from "@/lib/business";
import { formatMoney } from "@/lib/format";
import { HOME_REVIEWS } from "@/lib/reviews";

const SERVICES = [
  {
    href: "/services#mot",
    book: "/book?service=mot",
    title: "Motorcycle MOT Testing",
    price: formatMoney(BUSINESS.motPrice),
    text: "Class 1 and Class 2 motorcycle MOT tests. The fee is paid at the workshop. VAT is not charged on the test fee.",
  },
  {
    href: "/services#servicing",
    book: "/book?service=service",
    title: "Servicing",
    price: "Priced on inspection",
    text: "Interim and full servicing for scooters and motorcycles. The cost is confirmed before any work is carried out.",
  },
  {
    href: "/services#repairs",
    book: "/book?service=repair",
    title: "Repairs",
    price: "Priced on inspection",
    text: "Fault finding and repairs. We inspect the motorcycle and provide a quote before starting work.",
  },
];

export default function HomePage() {
  return (
    <>
      <section className="hero">
        <div className="hero-copy">
          <p className="kicker">Acton, West London</p>
          <h1>Motorcycle MOT testing in Acton</h1>
          <p className="lede">
            W3 Motorcycles provides MOT testing, servicing and repairs at {ADDRESS_ONE_LINE}. The
            motorcycle MOT test fee is {formatMoney(BUSINESS.motPrice)}.
          </p>
          <div className="hero-actions">
            <Link className="btn btn-primary" href="/book">
              Book your MOT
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
            alt="W3 Motorcycles shopfront at 12–14 The Vale, Acton"
            width={PHOTOS.shopfront.width}
            height={PHOTOS.shopfront.height}
          />
        </figure>
      </section>

      <section className="section" id="services">
        <div className="section-head">
          <p className="kicker">Services</p>
          <h2>MOT testing, servicing and repairs</h2>
        </div>
        <div className="service-list">
          {SERVICES.map((service) => (
            <article key={service.title}>
              <div>
                <h3>
                  <Link href={service.href}>{service.title}</Link>
                </h3>
                <p>{service.text}</p>
              </div>
              <div className="service-aside">
                <strong>{service.price}</strong>
                <Link href={service.book}>Book</Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="section band" id="why">
        <div className="section-head">
          <p className="kicker">Why choose us</p>
          <h2>A local motorcycle workshop in W3</h2>
        </div>
        <ul className="points">
          <li>
            <strong>Based on The Vale, Acton.</strong>
            <span> Workshop at {ADDRESS_ONE_LINE}. East Acton station is about 0.6 miles away.</span>
          </li>
          <li>
            <strong>Motorcycle MOT test, {formatMoney(BUSINESS.motPrice)}.</strong>
            <span> The fee is paid at the workshop. There is no online booking charge.</span>
          </li>
          <li>
            <strong>Servicing and repairs priced on inspection.</strong>
            <span> We confirm the cost before any work begins.</span>
          </li>
          <li>
            <strong>
              {BUSINESS.rating.toFixed(1)} from {BUSINESS.reviewCount} Google reviews.
            </strong>
            <span> Read the latest reviews on our Google listing.</span>
          </li>
        </ul>
      </section>

      <section className="section" id="reviews">
        <div className="section-head">
          <p className="kicker">Reviews</p>
          <h2>What our customers say</h2>
          <p className="lede">
            <a href={BUSINESS.googleUrl}>Read our reviews on Google</a>
          </p>
        </div>
        <ReviewList reviews={HOME_REVIEWS} />
      </section>

      <section className="section visit" id="visit">
        <div>
          <p className="kicker">Visit us</p>
          <h2>{ADDRESS_ONE_LINE}</h2>
          <p>
            <a href={`tel:${BUSINESS.mobileTel}`}>{BUSINESS.mobileDisplay}</a>
            {" · "}
            <a href={BUSINESS.directionsUrl}>Directions</a>
          </p>
          <HoursTable />
          <p className="note">Please call to confirm opening on bank holidays.</p>
        </div>
        <MapPanel />
      </section>

      <section className="section">
        <div className="section-head">
          <p className="kicker">Questions</p>
          <h2>MOT and servicing</h2>
        </div>
        <div className="faqs">
          <details>
            <summary>How much is a motorcycle MOT?</summary>
            <p>
              The test fee is {formatMoney(BUSINESS.motPrice)}. VAT is not charged on the MOT fee.
              Payment is taken at the workshop.
            </p>
          </details>
          <details>
            <summary>How long does an MOT take?</summary>
            <p>Please allow about 45 minutes if you are waiting with the motorcycle.</p>
          </details>
          <details>
            <summary>Do you service scooters and larger motorcycles?</summary>
            <p>
              Yes. We service scooters, 125cc motorcycles and larger road bikes. Please call if you
              need to check that we can take your machine.
            </p>
          </details>
          <details>
            <summary>How are servicing and repairs priced?</summary>
            <p>Servicing and repairs are priced on inspection. Work starts only after you have agreed the quote.</p>
          </details>
        </div>
      </section>
    </>
  );
}
