import Link from "next/link";
import Image, { type StaticImageData } from "next/image";
import v1Logo from "../../../public/logos/v1.jpeg";
import { ArrowUpRight, Layers3, HandCoins, ShieldCheck, Wrench, Ticket, RadioTower, Factory } from "lucide-react";

const identities = {
  v1: { icon: Layers3, label: "V1", tone: "enterprise" },
  "v-inveztor": { icon: HandCoins, label: "V-Inveztor", tone: "finance" },
  ochuko: { icon: ShieldCheck, label: "OCHUKO", tone: "trust" },
  anyworks365: { icon: Wrench, label: "Anywork365", tone: "services" },
  faaji247: { icon: Ticket, label: "Faaji247", tone: "lifestyle" },
  watchdog112: { icon: RadioTower, label: "Watchdog112", tone: "safety" },
  "a-matrix": { icon: Factory, label: "A-Matrix", tone: "industry" },
};

const logos: Record<string, string | StaticImageData> = {
  v1: v1Logo,
  "v-inveztor": "/logos/v-inveztor.jpeg",
  anyworks365: "/logos/anywork365.jpg",
  "a-matrix": "/logos/a-matrix.jpeg",
  ochuko: "/logos/ochuko.jpeg",
  faaji247: "/logos/faaji247.jpeg",
  watchdog112: "/logos/watchdog112.jpeg",
};
const brandWebsites: Record<string, string> = {
  anyworks365: "https://anywork365.ng/",
  "a-matrix": "https://a-matrix.ng",
};
export function HomeProductCard({ name, slug, category, description }: { name: string; slug: string; category: string; description: string }) {
  const identity = identities[slug as keyof typeof identities];
  const Icon = identity?.icon ?? Layers3;
  const logo = logos[slug];
  return (
    <article className={`ref-product ref-product-${identity?.tone ?? "enterprise"}`}>
      <Link href={brandWebsites[slug] ?? `/products/${slug}`} className="ref-product-link" aria-label={`Explore ${name}`}>
        <div className={`ref-product-visual${logo ? " ref-product-has-logo" : ""}`} aria-hidden="true">
          {logo ? <Image src={logo} alt="" width={400} height={220} className="ref-product-logo" sizes="(max-width: 560px) 80vw, 30vw" /> : <>
          <Icon className="ref-product-watermark" strokeWidth={.75} />
          <span className="ref-product-symbol"><Icon size={34} strokeWidth={1.5} /></span>
          <span className="ref-product-wordmark">{identity?.label ?? name}</span>
          </>}
        </div>
        <div className="ref-product-copy">
          <div className="ref-product-copy-brand" aria-hidden="true">
            {logo ? <Image src={logo} alt="" fill sizes="(max-width: 560px) 70vw, 25vw" /> : <Icon strokeWidth={1} />}
          </div>
          <p className="ref-eyebrow">{category}</p>
          <h3>{name}</h3>
          <p>{description}</p>
          <div className="ref-product-action"><span>Explore product</span><span className="ref-product-arrow"><ArrowUpRight size={20} aria-hidden="true" /></span></div>
        </div>
      </Link>
    </article>
  );
}
