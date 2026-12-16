import type { Metadata } from "next";
import { ContactForm } from "@/components/ContactForm";
import { HoursTable } from "@/components/HoursTable";
import { MapPanel } from "@/components/MapPanel";
import { ADDRESS_ONE_LINE, BUSINESS } from "@/lib/business";

export const metadata: Metadata = {
  title: "Contact W3 Motorcycles, Acton",
  description: "Call W3 Motorcycles on 07747 987017. 12–14 The Vale, Acton, London W3 7SB.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <>
      <header className="page-hero">
        <p className="kicker">Contact</p>
        <h1>Contact the workshop</h1>
        <p className="lede">Call {BUSINESS.mobileDisplay}, or send a message using the form.</p>
      </header>
      <section className="section contact-layout">
        <div>
          <p className="phone-block">
            <a href={`tel:${BUSINESS.mobileTel}`}>{BUSINESS.mobileDisplay}</a>
            <span>{ADDRESS_ONE_LINE}</span>
          </p>
          <p>
            <a href={BUSINESS.directionsUrl}>Directions</a>
            {" · "}
            <a href={BUSINESS.googleUrl}>Google</a>
          </p>
          <HoursTable />
          <p className="note">{BUSINESS.stationNote}</p>
          <ContactForm />
        </div>
        <MapPanel />
      </section>
    </>
  );
}
