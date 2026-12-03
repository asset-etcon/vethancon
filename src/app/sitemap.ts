import type { MetadataRoute } from "next";
import { siteConfig } from "@/lib/data/site";
import { products, v1Apps } from "@/lib/data/products";
import { companyPages } from "@/lib/data/company";
export default function sitemap(): MetadataRoute.Sitemap { return ["", "/about", "/products", "/industries", "/contact", ...Object.keys(companyPages).map(s=>`/${s}`), ...products.map(p=>`/products/${p.slug}`), ...v1Apps.map(a=>`/v1/${a.slug}`)].map(path=>({url:`${siteConfig.url}${path}`})); }
