import Link from "next/link";

export default function NotFound() {
  return (
    <section className="page-hero narrow">
      <p className="kicker">404</p>
      <h1>That page isn’t on the ramp.</h1>
      <p className="lede">The address doesn’t match anything on this site.</p>
      <p>
        <Link className="btn btn-primary" href="/">
          Back to the workshop
        </Link>
      </p>
    </section>
  );
}
