import type { Metadata } from "next";
import { HoursTable } from "@/components/HoursTable";
import { BUSINESS } from "@/lib/business";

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
      <div className="page-banner">
        <img
          src={src("/images/shop/indian-scout.webp")}
          alt="An Indian Scout outside the shop"
          width={1600}
          height={1200}
        />
      </div>
      <section className="section split">
        <div className="prose">
          <p>
            W3 Motorcycles is at 12–14 The Vale, Uxbridge Road, Acton, London W3 7SB. Call{" "}
            {BUSINESS.mobileDisplay}.
          </p>
          <p>{BUSINESS.stationNote}</p>
          <p>There is a coffee bar in the shop if you wait for an MOT or a service.</p>
          <h2>Opening hours</h2>
          <HoursTable />
          <p className="note">Please call to confirm bank holidays.</p>
        </div>
        <figure className="side-photo portrait-photo">
          <img
            src={src("/images/shop/blue-yamahas.webp")}
            alt="Motorcycles lined up in the showroom"
            width={1200}
            height={1600}
          />
        </figure>
      </section>
    </>
  );
}
