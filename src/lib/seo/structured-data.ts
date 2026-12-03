import { siteConfig } from "@/lib/data/site";
import { products } from "@/lib/data/products";
export function organizationSchema() { return {"@context":"https://schema.org","@type":"Organization",name:siteConfig.legalName,description:siteConfig.description,slogan:siteConfig.tagline}; }
export function breadcrumbSchema(items:{name:string;path:string}[]) { return {"@context":"https://schema.org","@type":"BreadcrumbList",itemListElement:items.map((item,index)=>({"@type":"ListItem",position:index+1,name:item.name,item:`${siteConfig.url}${item.path}`}))}; }
export function homePageSchema() { return organizationSchema(); }
export function aboutPageSchema() { return organizationSchema(); }
export function productsPageSchema() { return {"@context":"https://schema.org","@type":"ItemList",name:"VethanCon Product Ecosystem",itemListElement:products.map((p,i)=>({"@type":"ListItem",position:i+1,name:p.name,url:p.url === "#" ? undefined : p.url}))}; }
export function servicesPageSchema() { return organizationSchema(); }
export function contactPageSchema() { return organizationSchema(); }
