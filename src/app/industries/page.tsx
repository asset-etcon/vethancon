import Link from "next/link";
import { industries } from "@/lib/data/industries";
import { ContentPage, ContentCard } from "@/components/ui/ContentPage";
export const metadata={title:"Industries",description:"Explore the industries our technology ecosystem is designed to support."};
export default function IndustriesPage() { return <ContentPage eyebrow="Industries" title="Industry-driven solutions." description="Explore the products designed to address the needs of businesses, institutions and communities."><div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{industries.map(i=><ContentCard key={i.title} title={i.title}><ul className="space-y-3">{i.products.map(p=><li key={p.name}><Link className="text-blue underline" href={p.href}>{p.name}</Link></li>)}</ul></ContentCard>)}</div></ContentPage>; }
