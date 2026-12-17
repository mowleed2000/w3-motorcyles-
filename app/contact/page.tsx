import type { Metadata } from "next";
import { ContactForm } from "@/components/ContactForm";
import { HoursTable } from "@/components/HoursTable";
import { ADDRESS_ONE_LINE, BUSINESS } from "@/lib/business";

export const metadata: Metadata = {
  title: "Contact W3 Motorcycles, Acton",
  description: "Call 07747 987017. 12–14 The Vale, Acton, London W3 7SB.",
  alternates: { canonical: "/contact" },
};

const mapSrc =
  "https://maps.google.com/maps?q=12-14%20The%20Vale%2C%20Acton%2C%20London%20W3%207SB&z=16&output=embed";

export default function ContactPage() {
  return (
    <>
      <header className="page-hero">
        <p className="kicker">Contact</p>
        <h1>Contact the workshop</h1>
        <p className="lede">Call {BUSINESS.mobileDisplay}, or send a message.</p>
      </header>
      <section className="section contact-layout">
        <div>
          <p className="phone-block">
            <a href={`tel:${BUSINESS.mobileTel}`}>{BUSINESS.mobileDisplay}</a>
            <span>{ADDRESS_ONE_LINE}</span>
          </p>
          <p>
            <a href={BUSINESS.directionsUrl}>Directions</a>
          </p>
          <HoursTable />
          <ContactForm />
        </div>
        <iframe className="map" title="Map of W3 Motorcycles, 12–14 The Vale, Acton" src={mapSrc} loading="lazy" />
      </section>
    </>
  );
}
