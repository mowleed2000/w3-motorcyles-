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
        <p className="kicker">Diary</p>
        <h1>Book an MOT, a service, or a repair.</h1>
        <p className="lede">
          MOT slots are every half hour, one bike at a time, last start an hour before close. The
          test is {formatMoney(BUSINESS.motPrice)}. Servicing and repairs share drop-off times, two
          bikes each, and are priced at the workshop. Nothing is charged on this page.
          {process.env.NEXT_PUBLIC_DEMO_MODE === "1"
            ? " This preview keeps the diary in your browser, with the same rules and the same confirmation screen."
            : ""}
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
