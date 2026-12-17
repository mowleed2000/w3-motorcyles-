import type { Metadata } from "next";
import { ServiceGrid } from "@/components/ServiceGrid";
import { SERVICE_CARDS } from "@/lib/content";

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
        <p className="lede">MOT testing is £29.65. Everything else is priced on inspection.</p>
      </header>
      <section className="section">
        <ServiceGrid items={SERVICE_CARDS} />
      </section>
    </>
  );
}
