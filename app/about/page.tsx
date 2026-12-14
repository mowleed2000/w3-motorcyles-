import type { Metadata } from "next";
import Image from "next/image";
import { HoursTable } from "@/components/HoursTable";
import { ADDRESS_ONE_LINE, BUSINESS, PHOTOS } from "@/lib/business";

export const metadata: Metadata = {
  title: "About the workshop on The Vale, Acton | W3 Motorcycles",
  description:
    "W3 Motorcycles is the motorcycle workshop at 12–14 The Vale, Acton, London W3 7SB. Also listed as West London Bikes & Scooters.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <>
      <header className="page-hero">
        <p className="kicker">About</p>
        <h1>The workshop at the Acton end of the Uxbridge Road.</h1>
        <p className="lede">
          Google lists the business as W3 Motorcycles, a motorcycle shop in London. Directories and
          the DVSA register use the longer name, {BUSINESS.alsoKnownAs}, at the same address:{" "}
          {ADDRESS_ONE_LINE}.
        </p>
      </header>
      <section className="section split">
        <div className="prose">
          <p>
            Riders writing on Google talk about Ameen by name. The reviews that go back several
            years describe the same thing: a straight answer, a price that doesn’t wander, and a
            shop that will do a small job without turning it into a big one. That is the reputation
            this site is built around. It is not a claim that every visit has gone well. The rating
            is {BUSINESS.rating.toFixed(1)} from {BUSINESS.reviewCount} reviews, and the ones that
            aren’t happy are on the Google listing with the rest.
          </p>
          <p>
            The old website, westlondonbikes.co.uk, is no longer the shop’s site. There isn’t a
            public Instagram account we could find. The phone numbers that check out are the mobile
            on the Google profile, {BUSINESS.mobileDisplay}, and the landline on the MOT register,{" "}
            {BUSINESS.landlineDisplay}. We did not put an email address on this site, because the
            only one we saw was on a third-party summary and we couldn’t confirm it.
          </p>
          <p>
            {BUSINESS.stationNote} Buses run along the Uxbridge Road. If you’re leaving the bike,
            East Acton on the Central line is the simplest way back.
          </p>
          <h2>Hours</h2>
          <HoursTable />
          <p className="note">
            Monday to Wednesday and Friday 9am–6pm, Thursday 9am–6:30pm, Saturday 9am–3pm, Sunday
            closed. A Monday evening view of the Google listing — closed, opens 9am Tuesday — matches
            that. Bank holidays are not spelled out. Call.
          </p>
        </div>
        <figure className="side-photo">
          <Image
            src={PHOTOS.scooter.src}
            alt={PHOTOS.scooter.alt}
            width={PHOTOS.scooter.width}
            height={PHOTOS.scooter.height}
          />
          <figcaption>
            {PHOTOS.scooter.credit} / Pexels. A Vespa, because customers have bought and maintained
            them here. Not a bike from this shop.
          </figcaption>
        </figure>
      </section>
    </>
  );
}
