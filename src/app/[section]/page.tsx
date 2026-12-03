import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { companyPages } from "@/lib/data/company";
import { ContentPage, ContentCard } from "@/components/ui/ContentPage";
const legal = ["privacy", "terms", "cookies", "responsible-disclosure"];
export function generateStaticParams() { return ["partnerships", ...legal].map(section=>({section})); }
export async function generateMetadata({params}: {params:Promise<{section:string}>}):Promise<Metadata> { const {section}=await params; const page=companyPages[section as keyof typeof companyPages]; return {title: page?.label ?? section,description:page?.description, ...(legal.includes(section) ? {robots:{index:false,follow:false}} : {})}; }
export default async function CompanyPage({params}: {params:Promise<{section:string}>}) { const {section}=await params; if(legal.includes(section)) return <ContentPage eyebrow="Pending review" title={`${section.replaceAll('-', ' ')} — Draft`} description="This page is awaiting approved content and legal review. It is not a published policy." />; const page=companyPages[section as keyof typeof companyPages]; if(!page) notFound(); return <ContentPage eyebrow={page.label} title={page.title} description={page.description}><div className="grid gap-6 sm:grid-cols-2">{page.sections.map(s=><ContentCard key={s.title} title={s.title}><p>{s.text}</p></ContentCard>)}</div>{section==='partnerships' && <div className="mt-8 flex flex-wrap gap-4">{['Become a Partner','Investor Enquiries','Schedule a Meeting'].map((label,i)=><Link key={label} className="rounded-full bg-navy px-6 py-3 text-sm font-semibold text-white" href={`/contact?interest=${i===1?'Investment':'Partnership'}`}>{label}</Link>)}</div>}</ContentPage>; }
