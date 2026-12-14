import type { Metadata } from "next";
import { ContactForm } from "@/components/ContactForm";
import { HoursTable } from "@/components/HoursTable";
import { MapPanel } from "@/components/MapPanel";
import { ADDRESS_ONE_LINE, BUSINESS } from "@/lib/business";

export const metadata: Metadata = {
  title: "Contact and directions | W3 Motorcycles, W3 7SB",
  description:
    "Call W3 Motorcycles on 07747 987017 or visit 12–14 The Vale, Acton, London W3 7SB. Opening hours and a map.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <>
      <header className="page-hero">
        <p className="kicker">Contact</p>
        <h1>Ring the shop, or leave a message on the desk.</h1>
        <p className="lede">
          The fastest way is the phone. Messages sent here are stored for the workshop. They are not
          emailed, because no confirmed email address was published.
        </p>
      </header>
      <section className="section contact-layout">
        <div>
          <p className="phone-block">
            <a href={`tel:${BUSINESS.mobileTel}`}>{BUSINESS.mobileDisplay}</a>
            <span>Mobile on the Google listing</span>
          </p>
          <p className="phone-block">
            <a href={`tel:${BUSINESS.landlineTel}`}>{BUSINESS.landlineDisplay}</a>
            <span>Landline on the DVSA register</span>
          </p>
          <p>{ADDRESS_ONE_LINE}</p>
          <p>
            <a href={BUSINESS.directionsUrl}>Get directions</a>
            {" · "}
            <a href={BUSINESS.googleUrl}>Google listing</a>
            {" · "}
            <a href={BUSINESS.facebookUrl}>Facebook</a>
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
