import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

interface CTASectionProps {
  heading?: string;
  description?: string;
  buttonLabel?: string;
  buttonHref?: string;
}

export function CTASection({
  heading = "The Future Is What We Build Together.",
  description = "Through our growing ecosystem of intelligent software applications, innovative digital marketplaces and technology-enabled solutions, we are connecting people, businesses, capital, information and opportunities. We are engineering possibilities.",
  buttonLabel = "Partner With Us",
  buttonHref = "/contact?interest=Partnership",
}: CTASectionProps) {
  return <section className="site-callout"><div className="site-container site-callout-grid">
    <h2>{heading}</h2>
    <p>{description}</p>
    <Link href={buttonHref} className="ref-button">{buttonLabel}<ArrowUpRight size={16} aria-hidden="true" /></Link>
  </div></section>;
}
