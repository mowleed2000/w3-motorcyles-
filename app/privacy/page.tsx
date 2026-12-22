import type { Metadata } from "next";
import { JsonLd } from "@/components/JsonLd";
import { BUSINESS } from "@/lib/business";
import { breadcrumbJsonLd, pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "Privacy | W3 Motorcycles",
  description: "How W3 Motorcycles uses details sent through the booking form, enquiry form and newsletter.",
  path: "/privacy/",
});

export default function PrivacyPage() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "Privacy", path: "/privacy/" }])} />
      <header className="page-hero">
        <p className="kicker">Privacy</p>
        <h1>How we use your details</h1>
        <p className="lede">This page explains what the website asks for, and why.</p>
      </header>
      <section className="section prose">
        <h2>Bookings</h2>
        <p>
          The booking form asks for the motorcycle registration, make and model, the service required, a date and time,
          and your name, mobile number and email address. These details are used to arrange the appointment and to contact
          you about it.
        </p>
        <h2>Enquiries</h2>
        <p>
          The contact form asks for your name, phone number, email address and message. The workshop uses them to reply
          to the enquiry.
        </p>
        <h2>Newsletter</h2>
        <p>
          If you subscribe, the email address is used for workshop updates. You can ask to be removed by calling{" "}
          {BUSINESS.mobileDisplay}.
        </p>
        <h2>Contact</h2>
        <p>
          For a question about your details, call {BUSINESS.mobileDisplay} or write to the workshop at 12–14 The Vale,
          Uxbridge Road, Acton, London W3 7SB.
        </p>
      </section>
    </>
  );
}
