import Link from "next/link";
import { Icon } from "@/components/Icons";
import type { ServiceCard } from "@/lib/content";

const src = (path: string) => `${process.env.NEXT_PUBLIC_BASE_PATH || ""}${path}`;

export function ServiceGrid({
  items,
  balanced = false,
  detailed = false,
}: {
  items: ServiceCard[];
  balanced?: boolean;
  detailed?: boolean;
}) {
  return (
    <div className={balanced ? "cards cards-balanced" : "cards"}>
      {items.map((item) => (
        <article key={item.title} className="card">
          <img
            src={src(item.image)}
            alt={item.alt}
            width={item.width}
            height={item.height}
            loading="lazy"
            decoding="async"
          />
          <div className="card-body">
            <Icon name={item.icon} />
            <h3>{item.title}</h3>
            <p>{item.line}</p>
            {detailed ? (
              <ul className="card-list">
                {item.included.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            ) : null}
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
