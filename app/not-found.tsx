import Link from "next/link";

export default function NotFound() {
  return (
    <section className="page-hero narrow">
      <p className="kicker">404</p>
      <h1>Page not found</h1>
      <p className="lede">Return to the homepage or book an MOT.</p>
      <p className="hero-actions">
        <Link className="btn btn-primary" href="/">
          Homepage
        </Link>
        <Link className="btn btn-ghost" href="/book">
          Book an MOT
        </Link>
      </p>
    </section>
  );
}
