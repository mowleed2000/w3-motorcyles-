"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { BUSINESS, PHOTOS } from "@/lib/business";

const asset = (path: string) => `${process.env.NEXT_PUBLIC_BASE_PATH || ""}${path}`;

const LINKS = [
  { href: "/services", label: "Services" },
  { href: "/blog", label: "Advice" },
  { href: "/about", label: "About" },
  { href: "/reviews", label: "Reviews" },
  { href: "/contact", label: "Contact" },
];

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.classList.toggle("menu-open", open);
    return () => document.body.classList.remove("menu-open");
  }, [open]);

  return (
    <header className="site-header">
      <div className="utility">
        <p>Motorcycle MOT testing · Acton, W3</p>
        <a href={`tel:${BUSINESS.mobileTel}`}>{BUSINESS.mobileDisplay}</a>
      </div>
      <div className="nav-bar">
        <Link href="/" className="brand">
          <img className="logo" src={asset(PHOTOS.logo.src)} alt="W3 Motorcycles" width={52} height={52} decoding="async" />
          <span className="wordmark">
            <span>W3</span>
            Motorcycles
          </span>
        </Link>
        <nav className="nav-desktop" aria-label="Primary">
          {LINKS.map((link) => (
            <Link key={link.href} href={link.href} aria-current={pathname === link.href ? "page" : undefined}>
              {link.label}
            </Link>
          ))}
        </nav>
        <div className="nav-actions">
          <a className="nav-call" href={`tel:${BUSINESS.mobileTel}`}>
            Call
          </a>
          <Link className="btn btn-primary" href="/book">
            <span className="btn-long">Book a slot</span>
            <span className="btn-short">Book</span>
          </Link>
          <button type="button" className="menu-btn" aria-expanded={open} aria-controls="site-menu" onClick={() => setOpen(true)}>
            Menu
          </button>
        </div>
      </div>
      <div id="site-menu" className={open ? "drawer is-open" : "drawer"} aria-hidden={!open}>
        <button type="button" className="menu-btn menu-close" onClick={() => setOpen(false)}>
          Close
        </button>
        <nav aria-label="Mobile">
          {LINKS.map((link) => (
            <Link key={link.href} href={link.href}>
              {link.label}
            </Link>
          ))}
          <Link href="/book">Book your MOT</Link>
        </nav>
      </div>
    </header>
  );
}

export function MobileBar() {
  return (
    <div className="mobile-bar">
      <a href={`tel:${BUSINESS.mobileTel}`}>Call {BUSINESS.mobileDisplay}</a>
      <Link href="/book">Book</Link>
    </div>
  );
}
