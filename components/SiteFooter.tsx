import Link from "next/link";
import { ADDRESS_ONE_LINE, BUSINESS, PHOTOS } from "@/lib/business";

const asset = (path: string) => `${process.env.NEXT_PUBLIC_BASE_PATH || ""}${path}`;

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="footer-grid">
        <div>
          <p className="brand footer-mark">
            <img className="logo footer-logo" src={asset(PHOTOS.logo.src)} alt="" width={72} height={72} />
            <span className="wordmark">
              <span>W3</span>
              Motorcycles
            </span>
          </p>
          <p>{ADDRESS_ONE_LINE}</p>
          <p>
            <a href={`tel:${BUSINESS.mobileTel}`}>{BUSINESS.mobileDisplay}</a>
            <br />
            <a href={`tel:${BUSINESS.landlineTel}`}>{BUSINESS.landlineDisplay}</a>
          </p>
        </div>
        <div className="footer-links">
          <p className="footer-label">Workshop</p>
          <Link href="/services">Services</Link>
          <Link href="/book">Book an MOT</Link>
          <Link href="/about">About</Link>
          <Link href="/reviews">Reviews</Link>
          <Link href="/contact">Contact</Link>
        </div>
        <div>
          <p className="footer-label">Listed as</p>
          <p>
            {BUSINESS.alsoKnownAs}. DVSA site {BUSINESS.vts} on the {BUSINESS.vtsRegister} register,
            Class 1 and Class 2 motorcycles. Call to confirm a tester is in.
          </p>
          <p className="footer-inline">
            <a href={BUSINESS.googleUrl}>Google listing</a>
            <span aria-hidden="true"> · </span>
            <a href={BUSINESS.facebookUrl}>Facebook</a>
            <span aria-hidden="true"> · </span>
            <Link href="/admin">Staff desk</Link>
          </p>
        </div>
      </div>
      <p className="photo-credit">
        Photographs of the shop on The Vale, and an earlier West London Bikes & Scooters frontage.
        The small bike pictures are low-resolution and are shown only as thumbnails.
      </p>
    </footer>
  );
}
