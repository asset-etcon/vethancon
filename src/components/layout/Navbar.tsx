"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Menu, X, ArrowUpRight, ChevronDown } from "lucide-react";

const navLinks = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Products", href: "/products" },
  { label: "Industries", href: "/industries" },
  { label: "Innovation", href: "/innovation" },
  { label: "Partnerships", href: "/partnerships" },
  { label: "Insights", href: "/insights" },
  { label: "Careers", href: "/careers" },
  { label: "Contact Us", href: "/contact" },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const closeMobile = () => setMobileOpen(false);

  return (
    <header className="reference-header">
      <nav aria-label="Main navigation">
        <Link href="/" aria-label="VethanCon home"><Image src="/VethanCon no background.png" alt="VethanCon" width={5009} height={1369} className="ref-logo" priority /></Link>
        <ul className="ref-nav-links">{navLinks.filter(link => link.href !== "/contact").map(link => <li key={link.href}><Link href={link.href} aria-current={pathname === link.href ? "page" : undefined}>{link.label}{link.href === "/products" && <ChevronDown size={12} aria-hidden="true" />}</Link></li>)}</ul>
        <Link href="/contact" className="ref-button">Talk to our team <ArrowUpRight size={16} aria-hidden="true" /></Link>
        <button className="ref-menu-toggle" aria-label={mobileOpen ? "Close menu" : "Open menu"} aria-expanded={mobileOpen} aria-controls="reference-mobile-menu" onClick={() => setMobileOpen(!mobileOpen)} onKeyDown={event => { if (event.key === "Escape") closeMobile(); }}>{mobileOpen ? <X /> : <Menu />}</button>
      </nav>
      {mobileOpen && <div id="reference-mobile-menu" className="ref-mobile-nav" onKeyDown={event => { if (event.key === "Escape") closeMobile(); }}>{navLinks.map(link => <Link key={link.href} href={link.href} onClick={closeMobile}>{link.label}</Link>)}</div>}
    </header>
  );
}
