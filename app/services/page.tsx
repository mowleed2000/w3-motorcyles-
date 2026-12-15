import type { Metadata } from "next";
import Link from "next/link";
import { BUSINESS, PHOTOS } from "@/lib/business";
import { formatMoney } from "@/lib/format";

export const metadata: Metadata = {
  title: "Motorcycle servicing and repairs in West London | W3 Motorcycles",
  description:
    "Motorcycle MOT, servicing and repairs at W3 Motorcycles in Acton. Class 1 and 2 tests at £29.65. Quotes before any other work.",
  alternates: { canonical: "/services" },
};

export default function ServicesPage() {
  return (
    <>
      <header className="page-hero">
        <p className="kicker">Services</p>
        <h1>MOT, servicing and repairs. Not a showroom site.</h1>
        <p className="lede">
          The Google listing is a motorcycle shop, and plenty of reviews are about bikes people
          bought here. This site is for the workshop: the test, the service, and the repair. There
          is no bike catalogue and no invented price list.
        </p>
      </header>

      <article className="section service-block" id="mot">
        <div>
          <p className="kicker">01 · Set price</p>
          <h2>Motorcycle MOT</h2>
          <p className="price-line">{formatMoney(BUSINESS.motPrice)}</p>
          <p>
            Class 1 is a motorcycle up to 200cc. Class 2 is over 200cc. Both are capped at{" "}
            {formatMoney(BUSINESS.motPrice)}. A motorcycle with a sidecar is capped at{" "}
            {formatMoney(BUSINESS.sidecarMotPrice)}. VAT is not charged on the test fee.
          </p>
          <p>
            The blue DVSA vehicle testing station sign is on the yellow fascia. The premises are
            listed as {BUSINESS.alsoKnownAs}, DVSA site {BUSINESS.vts}, on the {BUSINESS.vtsRegister}{" "}
            active-stations register, authorised for Class 1 and Class 2. Ring {BUSINESS.mobileDisplay}{" "}
            if you need to know a tester is in before you ride over.
          </p>
          <p>
            An MOT is the DVSA safety inspection, not a service. On a bike that means lights, horn,
            brakes, tyres, steering, suspension, chain, frame, exhaust and the number plate. It does
            not include oil or a general mechanical going-over. The official fee table is on{" "}
            <a href={BUSINESS.govMotFeesUrl}>GOV.UK</a>.
          </p>
          <p>
            Ride it here only if it is insured. Bring the key. The old certificate helps if you have
            it, and the test can still be done without it.
          </p>
          <Link className="btn btn-primary" href="/book?service=mot">
            Book an MOT
          </Link>
        </div>
        <figure className="side-photo">
          <img
            src={`${process.env.NEXT_PUBLIC_BASE_PATH || ""}${PHOTOS.shopfront.src}`}
            alt={PHOTOS.shopfront.alt}
            width={PHOTOS.shopfront.width}
            height={PHOTOS.shopfront.height}
          />
          <figcaption>The testing station sign is on the fascia, above the window.</figcaption>
        </figure>
      </article>

      <article className="section service-block alt" id="servicing">
        <div>
          <p className="kicker">02 · Quoted first</p>
          <h2>Servicing</h2>
          <p>
            There isn’t a printed menu. A shorter visit is usually the oil and a look at the brakes,
            chain and tyres. A bigger one goes further into what that bike is due. What it costs
            depends on the machine, so the number comes from the workshop, not from this website.
          </p>
          <p>
            Gaetano’s Google review, from March 2023, says he comes back “to renew my MOT and
            ordinary maintenence”. That’s the work. Drop-off slots are 9am, 10:30am, 1pm and, on
            weekdays, 3pm. Two bikes can be booked into each drop-off. Saturday’s last drop-off is
            1pm, because the shop shuts at 3.
          </p>
          <Link className="btn btn-primary" href="/book?service=service">
            Book a service
          </Link>
        </div>
      </article>

      <article className="section service-block" id="repairs">
        <div>
          <p className="kicker">03 · Quoted first</p>
          <h2>Repairs</h2>
          <p>
            Describe the fault in the booking: it won’t start, the brake feels wrong, a mirror, a
            battery. We’ll look, then tell you the cost. Nothing extra gets done on a nod you didn’t
            give.
          </p>
          <p>
            If it won’t ride here, say so. One review mentions the bike being picked up after an
            accident, and another mentions a battery brought out at night. Those were one-off helps.
            Collection is not a service this site can promise. The shop will ring you.
          </p>
          <p>
            Customers have written about Vespas and a Triumph. We are not a franchise for either.
            Commuter 125s and scooters are the everyday work. If the bike is awkward — a sidecar, a
            very low custom, something that may not fit — call before you book.
          </p>
          <Link className="btn btn-primary" href="/book?service=repair">
            Book a repair
          </Link>
        </div>
      </article>
    </>
  );
}
