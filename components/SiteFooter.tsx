import Link from "next/link";
import { Newsletter } from "@/components/Newsletter";
import { ADDRESS_ONE_LINE, BUSINESS, formatHoursRange, HOURS, PHOTOS } from "@/lib/business";

const asset = (path: string) => `${process.env.NEXT_PUBLIC_BASE_PATH || ""}${path}`;

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="footer-grid">
        <div>
          <p className="brand footer-mark">
            <img className="logo footer-logo" src={asset(PHOTOS.logo.src)} alt="" width={64} height={64} loading="lazy" decoding="async" />
            <span className="wordmark">
              <span>W3</span>
              Motorcycles
            </span>
          </p>
          <p>{ADDRESS_ONE_LINE}</p>
          <p>
            <a href={`tel:${BUSINESS.mobileTel}`}>{BUSINESS.mobileDisplay}</a>
          </p>
          <p className="footer-actions">
            <a className="btn btn-primary" href={`tel:${BUSINESS.mobileTel}`}>
              Call
            </a>
            <Link className="btn btn-ghost" href="/book">
              Book an MOT
            </Link>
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
          <Link href="/privacy">Privacy</Link>
        </div>
        <div>
          <p className="footer-label">Opening hours</p>
          <ul className="footer-hours">
            {HOURS.map((row) => (
              <li key={row.label}>
                <span>{row.label}</span>
                <span>{formatHoursRange(row.open, row.close)}</span>
              </li>
            ))}
          </ul>
          <p className="footer-links">
            <a href={BUSINESS.directionsUrl}>Directions</a>
          </p>
        </div>
        <div className="footer-news">
          <Newsletter compact />
          <p className="note">
            <Link href="/privacy">How we use your details</Link>
          </p>
        </div>
      </div>
    </footer>
  );
}
