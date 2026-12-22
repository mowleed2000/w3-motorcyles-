import type { Metadata } from "next";
import { JsonLd } from "@/components/JsonLd";
import { ServiceGrid } from "@/components/ServiceGrid";
import { SERVICE_CARDS } from "@/lib/content";
import { breadcrumbJsonLd, pageMeta } from "@/lib/seo";

const src = (path: string) => `${process.env.NEXT_PUBLIC_BASE_PATH || ""}${path}`;

export const metadata: Metadata = pageMeta({
  title: "Motorcycle servicing and repairs in Acton | W3 Motorcycles",
  description: "MOT testing, servicing, tyres, brakes and repairs at W3 Motorcycles, Acton. MOT £29.65. Sidecar MOT £37.80.",
  path: "/services/",
});

export default function ServicesPage() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "Services", path: "/services/" }])} />
      <header className="page-hero">
        <p className="kicker">Services</p>
        <h1>Workshop services</h1>
        <p className="lede">MOT testing is £29.65. A sidecar MOT is £37.80. Everything else is priced on inspection.</p>
      </header>
      <div className="page-banner">
        <img src={src("/images/shop/yamaha-r1.webp")} alt="A Yamaha R1 outside the shop" width={1200} height={900} loading="lazy" decoding="async" />
      </div>
      <section className="section">
        <h2>MOT fees</h2>
        <div className="compare">
          <article>
            <h3>Class 1</h3>
            <p>Motorcycles up to 200cc</p>
            <strong>£29.65</strong>
          </article>
          <article>
            <h3>Class 2</h3>
            <p>Motorcycles over 200cc</p>
            <strong>£29.65</strong>
          </article>
          <article>
            <h3>With sidecar</h3>
            <p>Motorcycle MOT with a sidecar</p>
            <strong>£37.80</strong>
          </article>
        </div>
        <p className="lede">Quotes are agreed before any repair work starts. VAT is not charged on the MOT test fee.</p>
      </section>
      <section className="section">
        <h2>What we offer</h2>
        <ServiceGrid items={SERVICE_CARDS} balanced detailed />
      </section>
    </>
  );
}
