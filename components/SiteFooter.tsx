import Link from "next/link";
import { Newsletter } from "@/components/Newsletter";
import { ADDRESS_ONE_LINE, BUSINESS, PHOTOS } from "@/lib/business";

const asset = (path: string) => `${process.env.NEXT_PUBLIC_BASE_PATH || ""}${path}`;

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="footer-grid">
        <div>
          <p className="brand footer-mark">
            <img className="logo footer-logo" src={asset(PHOTOS.logo.src)} alt="" width={64} height={64} />
            <span className="wordmark">
              <span>W3</span>
              Motorcycles
            </span>
          </p>
          <p>{ADDRESS_ONE_LINE}</p>
          <p>
            <a href={`tel:${BUSINESS.mobileTel}`}>{BUSINESS.mobileDisplay}</a>
          </p>
        </div>
        <div className="footer-links">
          <p className="footer-label">Workshop</p>
          <Link href="/services">Services</Link>
          <Link href="/book">Book an MOT</Link>
          <Link href="/about">About</Link>
          <Link href="/reviews">Reviews</Link>
          <Link href="/contact">Contact</Link>
          <Link href="/blog">Advice</Link>
        </div>
        <div>
          <p className="footer-label">Find us</p>
          <p className="footer-links">
            <a href={BUSINESS.directionsUrl}>Directions</a>
            <a href={BUSINESS.googleUrl}>Google</a>
            <a href={BUSINESS.facebookUrl}>Facebook</a>
          </p>
          <Newsletter compact />
        </div>
      </div>
    </footer>
  );
}
