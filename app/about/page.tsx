import type { Metadata } from "next";
import { HoursTable } from "@/components/HoursTable";
import { ADDRESS_ONE_LINE, BUSINESS, PHOTOS } from "@/lib/business";

export const metadata: Metadata = {
  title: "About W3 Motorcycles, Acton",
  description:
    "W3 Motorcycles is a motorcycle workshop at 12–14 The Vale, Acton, London W3 7SB. MOT testing, servicing and repairs.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <>
      <header className="page-hero">
        <p className="kicker">About</p>
        <h1>Motorcycle workshop in Acton</h1>
        <p className="lede">
          W3 Motorcycles is based at {ADDRESS_ONE_LINE}. We carry out motorcycle MOT tests, servicing
          and repairs.
        </p>
      </header>
      <section className="section split">
        <div className="prose">
          <p>
            Riders use the workshop for routine MOTs, servicing and day-to-day repairs. Servicing and
            repair work is quoted before it begins. The MOT test fee is £29.65 and is paid at the
            workshop.
          </p>
          <p>
            The workshop is on The Vale, at the Uxbridge Road end of Acton. {BUSINESS.stationNote}{" "}
            Telephone {BUSINESS.mobileDisplay}.
          </p>
          <h2>Opening hours</h2>
          <HoursTable />
          <p className="note">Please call to confirm opening on bank holidays.</p>
        </div>
        <figure className="side-photo">
          <img
            src={`${process.env.NEXT_PUBLIC_BASE_PATH || ""}${PHOTOS.shopfront.src}`}
            alt="W3 Motorcycles shopfront at 12–14 The Vale, Acton"
            width={PHOTOS.shopfront.width}
            height={PHOTOS.shopfront.height}
          />
        </figure>
      </section>
    </>
  );
}
