import type { Metadata } from "next";
import { Suspense } from "react";
import { BookingWizard } from "@/components/BookingWizard";
import { BUSINESS } from "@/lib/business";
import { formatMoney } from "@/lib/format";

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
          MOT test fee is {formatMoney(BUSINESS.motPrice)}, paid at the workshop. Servicing and
          repairs are priced on inspection. Nothing is charged online.
        </p>
      </header>
      <section className="section book-section">
        <Suspense fallback={<p>Loading the diary…</p>}>
          <BookingWizard />
        </Suspense>
      </section>
    </>
  );
}
