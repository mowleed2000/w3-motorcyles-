import type { Metadata } from "next";
import { AdminDesk } from "@/components/AdminDesk";

export const metadata: Metadata = {
  title: "Workshop desk | W3 Motorcycles",
  robots: { index: false, follow: false },
};

export default function AdminPage() {
  return (
    <section className="section">
      <AdminDesk />
    </section>
  );
}
