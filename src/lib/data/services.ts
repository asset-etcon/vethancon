import type { LucideIcon } from "lucide-react";
import {
  Globe,
  Smartphone,
  Layers,
  Wallet,
  PenTool,
  Plug,
  CloudCog,
  Compass,
} from "lucide-react";

export interface Service {
  icon: LucideIcon;
  number: string;
  title: string;
  shortDescription: string;
  description: string;
  capabilities: string[];
  cta: string;
}

export const services: Service[] = [
  {
    icon: Globe,
    number: "01",
    title: "Web Application Development",
    shortDescription:
      "Fast, reliable and scalable web applications built for real business use.",
    description:
      "We design and engineer web applications that your team and customers actually enjoy using. From internal tools to customer-facing platforms, we build for performance, scalability and long-term maintainability.",
    capabilities: [
      "Custom web applications",
      "Enterprise portals & dashboards",
      "Progressive web apps",
      "Performance optimization",
      "Secure, modern architecture",
    ],
    cta: "Start a web project",
  },
  {
    icon: Smartphone,
    number: "02",
    title: "Mobile Application Development",
    shortDescription:
      "Native-quality mobile apps for iOS and Android that perform beautifully.",
    description:
      "From consumer apps to business productivity tools, we build mobile experiences that are fast, intuitive and reliable across devices.",
    capabilities: [
      "iOS & Android development",
      "Cross-platform applications",
      "App UI/UX design",
      "App store deployment",
      "API integration",
    ],
    cta: "Build a mobile app",
  },
  {
    icon: Layers,
    number: "03",
    title: "SaaS Development",
    shortDescription:
      "Multi-tenant SaaS platforms designed to scale from first user to millions.",
    description:
      "We help you design, build and launch software-as-a-service products with the architecture, billing, security and scalability a serious SaaS platform needs.",
    capabilities: [
      "Multi-tenant architecture",
      "Subscription & billing systems",
      "Admin & user dashboards",
      "Usage analytics",
      "Scalable cloud infrastructure",
    ],
    cta: "Launch a SaaS product",
  },
  {
    icon: Wallet,
    number: "04",
    title: "Fintech Development",
    shortDescription:
      "Secure digital financial products built to handle money and trust.",
    description:
      "We build fintech applications with security and compliance at the core — payments, wallets, lending and financial infrastructure designed for reliability.",
    capabilities: [
      "Payments & wallet systems",
      "Financial APIs",
      "KYC & identity verification",
      "Transaction security",
      "Regulatory-ready architecture",
    ],
    cta: "Build fintech technology",
  },
  {
    icon: PenTool,
    number: "05",
    title: "UI/UX Design",
    shortDescription:
      "Interfaces that look premium, feel intuitive and convert.",
    description:
      "We design clean, human-centered interfaces backed by research and product thinking — turning complex products into simple, elegant experiences.",
    capabilities: [
      "Product discovery & research",
      "Wireframing & prototyping",
      "UI design systems",
      "Interaction design",
      "Usability testing",
    ],
    cta: "Design with us",
  },
  {
    icon: Plug,
    number: "06",
    title: "API & System Integration",
    shortDescription:
      "Connect your systems and move data seamlessly across your stack.",
    description:
      "We build and integrate APIs that connect your products, third-party services and legacy systems into one smooth, automated workflow.",
    capabilities: [
      "REST & webhook APIs",
      "Third-party integrations",
      "Payment gateway integrations",
      "Data sync & migration",
      "System automation",
    ],
    cta: "Integrate your systems",
  },
  {
    icon: CloudCog,
    number: "07",
    title: "Cloud & DevOps",
    shortDescription:
      "Reliable cloud infrastructure and smooth deployment pipelines.",
    description:
      "We set up secure, resilient cloud environments and automated pipelines so your team can ship fast, deploy safely and scale without friction.",
    capabilities: [
      "Cloud architecture (AWS, GCP, Azure)",
      "CI/CD pipelines",
      "Containerization & orchestration",
      "Monitoring & observability",
      "Infrastructure as code",
    ],
    cta: "Optimize your infrastructure",
  },
  {
    icon: Compass,
    number: "08",
    title: "Technology Consulting",
    shortDescription:
      "Clear technical direction for teams, products and digital strategies.",
    description:
      "We help leadership teams make confident technology decisions — from product strategy and architecture reviews to engineering team guidance.",
    capabilities: [
      "Product & technology strategy",
      "Architecture review & design",
      "Digital transformation advice",
      "Engineering team advisory",
      "Technology stack selection",
    ],
    cta: "Get technology advice",
  },
];

export const homeServices = services.map((service) => ({
  icon: service.icon,
  title: service.title,
  description: service.shortDescription,
}));