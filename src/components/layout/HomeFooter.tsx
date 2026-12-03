import Image from "next/image";
import Link from "next/link";
import { siteConfig } from "@/lib/data/site";

const groups = [
  { title: "Explore", links: [["About VethanCon", "/about"], ["Our products", "/products"], ["Industries", "/industries"], ["Innovation", "/innovation"]] },
  { title: "Connect", links: [["Partnerships", "/partnerships"], ["Insights & news", "/insights"], ["Careers", "/careers"], ["Contact us", "/contact"]] },
  { title: "Our portfolio", links: [["V1 (V-on1) Business Suites", "/products/v1"], ["V-Inveztor", "/products/v-inveztor"], ["OCHUKO", "/products/ochuko"], ["Anywork365", "/products/anyworks365"], ["Faaji247", "/products/faaji247"]] },
];
const social = [["LinkedIn", siteConfig.social.linkedin], ["Instagram", siteConfig.social.instagram], ["Facebook", siteConfig.social.facebook], ["Youtube", ""]];
export default function HomeFooter() {
  return <footer className="reference-footer"><div className="ref-container"><div className="ref-footer-grid"><div className="ref-footer-brand"><Link href="/" aria-label="VethanCon home"><Image src="/VethanCon no background.png" alt="VethanCon" width={5009} height={1369} /></Link><p>Building practical technology for businesses, industries and communities.<br />A technology company within Vethan Concepts Group Limited.</p></div>{groups.map(group => <nav key={group.title} aria-label={group.title}><h2>{group.title}</h2><ul>{group.links.map(([label, href]) => <li key={href}><Link href={href}>{label}</Link></li>)}</ul></nav>)}<div><h2>Social channels</h2><ul>{social.map(([label, href]) => <li key={label}>{href && href !== "#" ? <a href={href} target="_blank" rel="noopener noreferrer">{label}</a> : <span>{label}</span>}</li>)}</ul></div></div><div className="ref-footer-bottom"><p>© 2026 VethanCon Technologies Limited. All rights reserved.</p><p>Part of Vethan Concepts Group Limited · Nigeria</p></div></div></footer>;
}
