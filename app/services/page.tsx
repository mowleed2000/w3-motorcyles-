import type { Metadata } from "next";
import { ServiceGrid } from "@/components/ServiceGrid";
import { SERVICE_CARDS } from "@/lib/content";

const src = (path: string) => `${process.env.NEXT_PUBLIC_BASE_PATH || ""}${path}`;

export const metadata: Metadata = {
  title: "Motorcycle servicing and repairs in Acton | W3 Motorcycles",
  description: "MOT testing, servicing, tyres, brakes and repairs at W3 Motorcycles, Acton. MOT £29.65.",
  alternates: { canonical: "/services" },
};

export default function ServicesPage() {
  return (
    <>
      <header className="page-hero">
        <p className="kicker">Services</p>
        <h1>Workshop services</h1>
        <p className="lede">MOT testing is £29.65. A sidecar MOT is £37.80. Everything else is priced on inspection.</p>
      </header>
      <div className="page-banner">
        <img src={src("/images/shop/yamaha-r1.webp")} alt="A Yamaha R1 outside the shop" width={1600} height={1200} />
      </div>
      <section className="section">
        <ServiceGrid items={SERVICE_CARDS} balanced />
      </section>
    </>
  );
}
