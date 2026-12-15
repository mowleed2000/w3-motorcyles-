import type { Metadata } from "next";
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
            The old website, westlondonbikes.co.uk, is no longer the shop’s site. The yellow fascia
            shows an Instagram name, but no public profile URL could be confirmed, so it is not
            linked. The phone numbers that check out are the mobile on the fascia and the Google
            profile, {BUSINESS.mobileDisplay}, and the landline {BUSINESS.landlineDisplay}, which is
            also on the earlier sign and the MOT register. We did not put an email address on this
            site, because none could be confirmed.
          </p>
          <p>
            {BUSINESS.stationNote} Buses run along the Uxbridge Road. If you’re leaving the bike,
            East Acton on the Central line is the simplest way back.
          </p>
          <h2>Where the name came from</h2>
          <p>
            Before the yellow W3 fascia, the workshop traded as West London Bikes & Scooters. The
            earlier frontage advertised MOT while you wait. The sign on that photograph reads 1
            Keith Grove and {BUSINESS.landlineDisplay}. The shop people use now is {ADDRESS_ONE_LINE}.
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
          <img
            src={`${process.env.NEXT_PUBLIC_BASE_PATH || ""}${PHOTOS.earlier.src}`}
            alt={PHOTOS.earlier.alt}
            width={PHOTOS.earlier.width}
            height={PHOTOS.earlier.height}
          />
          <figcaption>
            The earlier frontage, still signed West London Bikes & Scooters, with an MOT while you
            wait banner. The sign shows 1 Keith Grove and 020 8743 9698.
          </figcaption>
        </figure>
      </section>
    </>
  );
}
