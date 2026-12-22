import Link from "next/link";
import { Icon } from "@/components/Icons";
import type { ServiceCard } from "@/lib/content";

const src = (path: string) => `${process.env.NEXT_PUBLIC_BASE_PATH || ""}${path}`;

export function ServiceGrid({ items, balanced = false }: { items: ServiceCard[]; balanced?: boolean }) {
  return (
    <div className={balanced ? "cards cards-balanced" : "cards"}>
      {items.map((item) => (
        <article key={item.title} className="card">
          <img
            className={item.portrait ? "is-portrait" : undefined}
            src={src(item.image)}
            alt={item.alt}
            width={item.portrait ? 900 : 800}
            height={item.portrait ? 1200 : 533}
          />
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
