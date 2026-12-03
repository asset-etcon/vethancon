import Link from "next/link";
import Image from "next/image";
import { siteConfig } from "@/lib/data/site";

const companyLinks = [{"label": "About", "href": "/about"}, {"label": "Industries", "href": "/industries"}, {"label": "Innovation", "href": "/innovation"}, {"label": "Impact", "href": "/impact"}, {"label": "Partnerships", "href": "/partnerships"}, {"label": "Careers", "href": "/careers"}, {"label": "Insights", "href": "/insights"}, {"label": "Contact", "href": "/contact"}];

const policyGroups = [
  {
    title: "Legal",
    links: [
      { label: "Terms of Service", href: "/terms" },
      { label: "Privacy Policy", href: "/privacy" },
      { label: "Cookies Policy", href: "/cookies" },
      { label: "Acceptable Use Policy", href: "/acceptable-use" },
      { label: "Refund & Cancellation", href: "/refund-cancellation" },
      { label: "Product-Specific Agreements", href: "/product-agreements" },
    ],
  },
  {
    title: "Trust & Compliance",
    links: [
      { label: "Data Protection", href: "/data-protection" },
      { label: "Information Security", href: "/information-security" },
      { label: "Responsible AI", href: "/responsible-ai" },
      { label: "Service Availability", href: "/service-availability" },
      { label: "Report a Concern", href: "/report-a-concern" },
      { label: "Manage Cookie Preferences", href: "/cookie-preferences" },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="bg-navy text-white">
      <div className="mx-auto w-full max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 gap-x-6 gap-y-12 lg:grid-cols-[1.4fr_1fr_1fr_1fr] lg:gap-12">
          <div className="max-w-sm">
            <Image
              src="/VethanCon all white.png"
              alt="VethanCon Technologies logo"
              width={5009}
              height={1369}
              className="h-11 w-auto object-contain"
            />
            <p className="mt-5 text-sm leading-relaxed text-slate-400">
              Innovating Technology. Connecting Possibilities. Transforming Lives.
            </p>
            <p className="mt-2 text-sm leading-relaxed text-slate-400">
              {siteConfig.location}
            </p>
            <Image
              src="/vcgl wheel logo.png"
              alt="VCGL wheel logo"
              width={1024}
              height={1024}
              className="animate-footer-logo-spin mt-6 h-48 w-48 shrink-0 rounded-full object-contain"
            />
            <p className="mt-3 max-w-xs text-sm leading-relaxed text-slate-400">
              Vethancon Technonlogies, a subsidiary of VCGL
            </p>
          </div>

          <nav aria-label="Company links">
            <h2 className="text-sm font-semibold uppercase tracking-wider text-slate-300">
              Company
            </h2>
            <ul className="mt-5 space-y-3">
              {companyLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-sm text-slate-400 transition-colors hover:text-white"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {policyGroups.map((group) => (
            <nav key={group.title} aria-label={group.title}>
              <h2 className="text-sm font-semibold uppercase tracking-wider text-slate-300">
                {group.title}
              </h2>
              <ul className="mt-5 space-y-3">
                {group.links.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href} prefetch={false} className="text-sm text-slate-400 transition-colors hover:text-white">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 sm:flex-row">
          <p className="text-sm text-slate-400">
            © 2026 VethanCon Technologies Limited. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
