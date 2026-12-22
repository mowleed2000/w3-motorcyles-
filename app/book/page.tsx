import type { Metadata } from "next";
import { Suspense } from "react";
import { BookingWizard } from "@/components/BookingWizard";
import { BUSINESS } from "@/lib/business";
import { formatMoney } from "@/lib/format";

const src = (path: string) => `${process.env.NEXT_PUBLIC_BASE_PATH || ""}${path}`;

export const metadata: Metadata = {
  title: "Book a motorcycle MOT in Acton | W3 Motorcycles",
  description:
    "Book a motorcycle MOT, service or repair at W3 Motorcycles, The Vale, Acton W3. Choose a time during opening hours. MOT £29.65, paid at the shop.",
  alternates: { canonical: "/book" },
};

export default function BookPage() {
  return (
    <>
      <header className="page-hero">
        <p className="kicker">Booking</p>
        <h1>Book your MOT</h1>
        <p className="lede">
          Choose a service, enter the motorcycle details and select a time during opening hours. The
          MOT test fee is {formatMoney(BUSINESS.motPrice)}, paid at the workshop. A motorcycle MOT
          with a sidecar is {formatMoney(BUSINESS.sidecarMotPrice)}. Servicing and repairs are priced
          on inspection. Nothing is charged online.
        </p>
      </header>
      <section className="section book-visual">
        <img
          src={src("/images/shop/triumph-765.webp")}
          alt="A Triumph motorcycle in the workshop"
          width={1600}
          height={1466}
        />
        <div className="book-sidecar">
          <img
            src={src("/images/shop/vespa-sidecar.webp")}
            alt="A scooter with a sidecar outside the shop"
            width={900}
            height={1200}
          />
          <div>
            <p className="kicker">Sidecar MOT</p>
            <p className="price-line">{formatMoney(BUSINESS.sidecarMotPrice)}</p>
            <p>The fee for a motorcycle MOT with a sidecar. Paid at the workshop.</p>
            <p>Service and parking are at the rear.</p>
            <p>There is a coffee bar in the shop if you are waiting.</p>
          </div>
        </div>
      </section>
      <section className="section book-section">
        <Suspense fallback={<p>Loading the diary…</p>}>
          <BookingWizard />
        </Suspense>
      </section>
    </>
  );
}
