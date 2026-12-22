import type { Metadata } from "next";
import Link from "next/link";
import { HoursTable } from "@/components/HoursTable";
import { JsonLd } from "@/components/JsonLd";
import { ADDRESS_ONE_LINE, BUSINESS } from "@/lib/business";
import { breadcrumbJsonLd, pageMeta } from "@/lib/seo";

const src = (path: string) => `${process.env.NEXT_PUBLIC_BASE_PATH || ""}${path}`;

export const metadata: Metadata = pageMeta({
  title: "About W3 Motorcycles, Acton",
  description: "W3 Motorcycles at 12–14 The Vale, Acton. MOT testing, servicing and repairs. Call 07747 987017.",
  path: "/about/",
});

const REASONS = [
  { title: "Clear upfront pricing", line: "The MOT fee is £29.65. Other work is quoted before it starts." },
  { title: "All makes and models", line: "Motorcycles and scooters, including a sidecar MOT at £37.80." },
  { title: "Rear service and parking", line: "Service and parking are at the rear of the workshop." },
  { title: "In-store coffee bar", line: "Pause at the coffee bar while an MOT or service is completed." },
  { title: "4.6 stars on Google", line: "Rated 4.6 from 318 Google reviews." },
];

export default function AboutPage() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "About", path: "/about/" }])} />
      <header className="page-hero">
        <p className="kicker">About</p>
        <h1>The workshop on The Vale</h1>
        <p className="lede">MOT testing, servicing and repairs in Acton, W3.</p>
      </header>
      <div className="page-banner">
        <img src={src("/images/shop/indian-scout.webp")} alt="An Indian Scout outside the shop" width={1200} height={900} loading="lazy" decoding="async" />
      </div>
      <section className="section split">
        <div className="prose">
          <h2>The workshop</h2>
          <p>
            W3 Motorcycles is a motorcycle workshop at {ADDRESS_ONE_LINE}. The shop carries out Class 1 and Class 2 MOT
            tests, servicing, and repair work. Call {BUSINESS.mobileDisplay}.
          </p>
          <p>
            A standard motorcycle MOT is £29.65, paid at the workshop. VAT is not charged on the test fee. A motorcycle
            MOT with a sidecar is £37.80. Servicing, tyres, brakes, diagnostics, chain work and other repairs are priced
            on inspection. The quote is agreed before any of that work starts.
          </p>
          <p>{BUSINESS.stationNote} Service and parking are at the rear.</p>
          <p>There is a coffee bar in the shop if you wait for an MOT or a service.</p>
        </div>
        <figure className="side-photo portrait-photo">
          <img src={src("/images/shop/blue-yamahas.webp")} alt="Motorcycles lined up in the showroom" width={900} height={1200} loading="lazy" decoding="async" />
        </figure>
      </section>
      <section className="section band-soft">
        <h2>Why riders choose W3</h2>
        <ul className="check-grid">
          {REASONS.map((item) => (
            <li key={item.title}>
              <strong>{item.title}</strong>
              <span>{item.line}</span>
            </li>
          ))}
        </ul>
      </section>
      <section className="section split">
        <div>
          <h2>Opening hours</h2>
          <HoursTable />
          <p className="note">Please call to confirm bank holidays.</p>
        </div>
        <div>
          <h2>Find the workshop</h2>
          <p>{ADDRESS_ONE_LINE}</p>
          <p>
            <a href={`tel:${BUSINESS.mobileTel}`}>{BUSINESS.mobileDisplay}</a>
          </p>
          <p className="hero-actions">
            <Link className="btn btn-primary" href="/book">
              Book your MOT
            </Link>
            <a className="btn btn-ghost" href={`tel:${BUSINESS.mobileTel}`}>
              Call {BUSINESS.mobileDisplay}
            </a>
            <a className="btn btn-ghost" href={BUSINESS.directionsUrl}>
              Directions
            </a>
          </p>
        </div>
      </section>
    </>
  );
}
