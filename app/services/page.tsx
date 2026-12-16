import type { Metadata } from "next";
import Link from "next/link";
import { BUSINESS, PHOTOS } from "@/lib/business";
import { formatMoney } from "@/lib/format";

export const metadata: Metadata = {
  title: "Motorcycle servicing and repairs in Acton | W3 Motorcycles",
  description:
    "Motorcycle MOT testing, servicing and repairs at W3 Motorcycles, 12–14 The Vale, Acton. MOT £29.65. Other work priced on inspection.",
  alternates: { canonical: "/services" },
};

export default function ServicesPage() {
  return (
    <>
      <header className="page-hero">
        <p className="kicker">Services</p>
        <h1>Servicing and repairs</h1>
        <p className="lede">
          MOT testing, servicing and repairs for scooters and motorcycles at our Acton workshop.
        </p>
      </header>

      <article className="section service-block" id="mot">
        <div>
          <p className="kicker">MOT</p>
          <h2>Motorcycle MOT testing</h2>
          <p className="price-line">{formatMoney(BUSINESS.motPrice)}</p>
          <p>
            We carry out Class 1 and Class 2 motorcycle MOT tests. The test fee is{" "}
            {formatMoney(BUSINESS.motPrice)}, paid at the workshop. VAT is not charged on the MOT fee.
          </p>
          <p>
            An MOT is a statutory safety inspection. It is separate from a service. Please allow
            about 45 minutes if you are waiting. The motorcycle should be ridden here only if it is
            insured and road legal.
          </p>
          <Link className="btn btn-primary" href="/book?service=mot">
            Book your MOT
          </Link>
        </div>
        <figure className="side-photo">
          <img
            src={`${process.env.NEXT_PUBLIC_BASE_PATH || ""}${PHOTOS.shopfront.src}`}
            alt="W3 Motorcycles workshop on The Vale"
            width={PHOTOS.shopfront.width}
            height={PHOTOS.shopfront.height}
          />
        </figure>
      </article>

      <article className="section service-block alt" id="servicing">
        <div>
          <p className="kicker">Servicing</p>
          <h2>Motorcycle servicing</h2>
          <p>
            Servicing is priced on inspection. The work depends on the motorcycle and what it is due.
            We confirm the cost before any work is carried out.
          </p>
          <p>Drop-off times are available during opening hours. Please call {BUSINESS.mobileDisplay} if you need advice before booking.</p>
          <Link className="btn btn-primary" href="/book?service=service">
            Book a service
          </Link>
        </div>
      </article>

      <article className="section service-block" id="repairs">
        <div>
          <p className="kicker">Repairs</p>
          <h2>Motorcycle repairs</h2>
          <p>
            Repairs are priced on inspection. Describe the fault when you book. We inspect the
            motorcycle and agree the cost with you before starting the work.
          </p>
          <p>
            If the motorcycle cannot be ridden to the workshop, please call {BUSINESS.mobileDisplay}{" "}
            and we will advise you.
          </p>
          <Link className="btn btn-primary" href="/book?service=repair">
            Book a repair
          </Link>
        </div>
      </article>
    </>
  );
}
