import type { Metadata } from "next";
import { Suspense } from "react";
import { BookingWizard } from "@/components/BookingWizard";
import { HoursTable } from "@/components/HoursTable";
import { JsonLd } from "@/components/JsonLd";
import { BUSINESS } from "@/lib/business";
import { formatMoney } from "@/lib/format";
import { breadcrumbJsonLd, pageMeta } from "@/lib/seo";

const src = (path: string) => `${process.env.NEXT_PUBLIC_BASE_PATH || ""}${path}`;

export const metadata: Metadata = pageMeta({
  title: "Book a motorcycle MOT in Acton | W3 Motorcycles",
  description:
    "Book a motorcycle MOT, service or repair at W3 Motorcycles, The Vale, Acton W3. MOT £29.65. Sidecar MOT £37.80. Nothing is charged online.",
  path: "/book/",
});

export default function BookPage() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "Book", path: "/book/" }])} />
      <header className="page-hero">
        <p className="kicker">Booking</p>
        <h1>Book your MOT</h1>
        <p className="lede">
          Choose a service, enter the motorcycle details and select a time during opening hours. The MOT test fee is{" "}
          {formatMoney(BUSINESS.motPrice)}, paid at the workshop. A motorcycle MOT with a sidecar is{" "}
          {formatMoney(BUSINESS.sidecarMotPrice)}. Servicing and repairs are priced on inspection. Nothing is charged online.
        </p>
      </header>
      <section className="section book-layout">
        <Suspense fallback={<p>Loading the diary…</p>}>
          <BookingWizard />
        </Suspense>
        <aside className="book-summary">
          <img src={src("/images/shop/triumph-765.webp")} alt="A Triumph motorcycle in the workshop" width={1200} height={1100} loading="lazy" decoding="async" />
          <img className="book-summary-sidecar" src={src("/images/shop/vespa-sidecar-card.webp")} alt="A scooter with a sidecar outside the shop" width={900} height={840} loading="lazy" decoding="async" />
          <p>
            <strong>MOT {formatMoney(BUSINESS.motPrice)}</strong>
          </p>
          <p>
            <strong>Sidecar MOT {formatMoney(BUSINESS.sidecarMotPrice)}</strong>
          </p>
          <p>Service and parking are at the rear.</p>
          <p>There is a coffee bar in the shop if you are waiting.</p>
          <p>
            <a href={`tel:${BUSINESS.mobileTel}`}>{BUSINESS.mobileDisplay}</a>
          </p>
          <HoursTable />
        </aside>
      </section>
    </>
  );
}
