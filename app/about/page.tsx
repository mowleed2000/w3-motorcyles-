import type { Metadata } from "next";
import { HoursTable } from "@/components/HoursTable";
import { BUSINESS, PHOTOS } from "@/lib/business";

const src = (path: string) => `${process.env.NEXT_PUBLIC_BASE_PATH || ""}${path}`;

export const metadata: Metadata = {
  title: "About W3 Motorcycles, Acton",
  description: "W3 Motorcycles, 12–14 The Vale, Acton. MOT testing, servicing and repairs.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <>
      <header className="page-hero">
        <p className="kicker">About</p>
        <h1>The workshop on The Vale</h1>
        <p className="lede">MOT testing, servicing and repairs in Acton, W3.</p>
      </header>
      <section className="section split">
        <div className="prose">
          <p>
            W3 Motorcycles is at 12–14 The Vale, Uxbridge Road, Acton, London W3 7SB. Call{" "}
            {BUSINESS.mobileDisplay}.
          </p>
          <p>{BUSINESS.stationNote}</p>
          <h2>Opening hours</h2>
          <HoursTable />
          <p className="note">Please call to confirm bank holidays.</p>
        </div>
        <figure className="side-photo">
          <img
            src={src(PHOTOS.shopfront.src)}
            alt="W3 Motorcycles shopfront"
            width={PHOTOS.shopfront.width}
            height={PHOTOS.shopfront.height}
          />
        </figure>
      </section>
    </>
  );
}
