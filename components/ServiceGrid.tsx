import Link from "next/link";
import { Icon } from "@/components/Icons";
import type { ServiceCard } from "@/lib/content";

const src = (path: string) => `${process.env.NEXT_PUBLIC_BASE_PATH || ""}${path}`;

export function ServiceGrid({ items }: { items: ServiceCard[] }) {
  return (
    <div className="cards">
      {items.map((item) => (
        <article key={item.title} className="card">
          <img src={src(item.image)} alt={item.alt} width={800} height={533} />
          <div className="card-body">
            <Icon name={item.icon} />
            <h3>{item.title}</h3>
            <p>{item.line}</p>
            <div className="card-foot">
              <strong>{item.price}</strong>
              <Link href={item.href}>Book</Link>
            </div>
          </div>
        </article>
      ))}
    </div>
  );
}
