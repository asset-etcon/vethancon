import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { v1Apps } from "@/lib/data/products";
import { ContentPage, ContentCard } from "@/components/ui/ContentPage";
export function generateStaticParams() { return v1Apps.map(({slug})=>({slug})); }
export async function generateMetadata({params}: {params: Promise<{slug:string}>}): Promise<Metadata> { const {slug}=await params; const app=v1Apps.find(a=>a.slug===slug); return {title:app?.name ?? "Application not found",description:app?.description}; }
export default async function AppPage({params}: {params: Promise<{slug:string}>}) { const {slug}=await params; const app=v1Apps.find(a=>a.slug===slug); if(!app) notFound(); return <ContentPage eyebrow="V1 (V-on1) Business Suites" title={app.name} description={`An application for ${app.description}`}><div className="grid gap-6 sm:grid-cols-2"><ContentCard title="One connected business ecosystem"><p>Part of a modular ecosystem designed to help organizations digitize, automate, monitor and optimize business operations.</p></ContentCard><ContentCard title="Product overview"><p>Modular subscriptions are intended, subject to availability. Capabilities and launch status require confirmation.</p><Link className="mt-4 inline-block text-blue underline" href="/contact?interest=V1%20(V-on1)%20Business%20Suites">Request a Demo</Link></ContentCard></div><Link className="mt-8 inline-block text-blue underline" href="/products/v1">Explore all V1 applications</Link></ContentPage>; }
