export type ProductCategory = "SaaS" | "Fintech" | "Business" | "Consumer";

export interface Product {
  name: string;
  tagline: string;
  description: string;
  category: ProductCategory;
  features: string[];
  status: "Live" | "In Development" | "Coming Soon" | "Beta";
  logo?: string;
  url?: string;
}

export const productFilters: Array<"All" | ProductCategory> = [
  "All",
  "SaaS",
  "Fintech",
  "Business",
  "Consumer",
];

export const products: Product[] = [
  {
    name: "Anywork365.ng",
    tagline: "Connect with skilled service providers",
    description:
      "A digital platform connecting customers with skilled service providers and businesses.",
    category: "Business",
    features: [
      "Verified service providers",
      "Seamless booking flow",
      "Ratings and reviews",
      "Built-in communication",
    ],
    status: "Live",
    logo: "/anywork365.jpg",
    url: "https://anywork365.ng/",
  },
  {
    name: "V-One1",
    tagline: "Connected SaaS ecosystem",
    description:
      "v-one1 Technologies is building a new generation of connected SaaS products that help businesses manage, automate, and grow — all within one intelligent ecosystem.",
    category: "SaaS",
    features: [
      "V-One1-HR",
      "V-One1-EMS",
      "V-One1-LEDGER",
      "V-One1-CRM",
    ],
    status: "Live",
    logo: "/V-One1.png",
    url: "https://v-one1.vercel.app/",
  },
];