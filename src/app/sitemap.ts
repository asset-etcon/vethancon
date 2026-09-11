import type { MetadataRoute } from "next";
import { siteConfig } from "@/lib/data/site";
import { products } from "@/lib/data/products";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  const productEntries: MetadataRoute.Sitemap = products
    .filter((product) => product.url)
    .map((product) => ({
      url: product.url!,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.7,
      images: product.logo
        ? [`${siteConfig.url}${product.logo}`]
        : undefined,
    }));

  return [
    {
      url: siteConfig.url,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 1,
      images: [`${siteConfig.url}/vett.jpg`],
    },
    {
      url: `${siteConfig.url}/about`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.8,
      images: [`${siteConfig.url}/vett.jpg`],
    },
    {
      url: `${siteConfig.url}/products`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.9,
      images: products
        .filter((product) => product.logo)
        .map((product) => `${siteConfig.url}${product.logo}`),
    },
    {
      url: `${siteConfig.url}/services`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${siteConfig.url}/contact`,
      lastModified: now,
      changeFrequency: "yearly",
      priority: 0.7,
    },
    ...productEntries,
  ];
}