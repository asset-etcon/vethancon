import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  ChevronRight,
  HandCoins,
  ScanLine,
  Ticket,
  ShieldCheck,
  Factory,
} from "lucide-react";
import { products } from "@/lib/data/products";

const productSummaries = [
  { slug: "v1", label: "V1 Business Suites", description: "Bring your business operations together.", image: "/Hero logo icon/v1icon.png" },
  { slug: "v-inveztor", label: "V-Inveztor", description: "Connect business ambitions with financing.", icon: HandCoins, color: "text-amber-700" },
  { slug: "ochuko", label: "OCHUKO", description: "Product verification, traceability and trust.", icon: ScanLine, color: "text-emerald-700" },
  { slug: "anyworks365", label: "Anyworks365", description: "Connect with skilled people for everyday jobs.", image: "/Hero logo icon/anywork365icon.jpg" },
  { slug: "faaji247", label: "Faaji247", description: "Discover places, events and shared experiences.", icon: Ticket, color: "text-violet-700" },
  { slug: "watchdog112", label: "Watchdog112", description: "Help communities stay connected and safer.", icon: ShieldCheck, color: "text-red-700" },
  { slug: "a-matrix", label: "a-matrix.ng", description: "Bring industrial buyers and suppliers together.", icon: Factory, color: "text-slate-600" },
];

export default function Hero() {
  return (
    <section aria-labelledby="hero-heading" className="border-b border-slate-200 bg-[#f8f9fb]">
      <div className="mx-auto grid max-w-7xl gap-12 px-4 pt-32 pb-14 sm:px-6 sm:pt-36 lg:grid-cols-[minmax(0,1fr)_360px] lg:gap-16 lg:px-8 lg:pt-40 lg:pb-20 xl:gap-24">
        <div className="min-w-0">
          <h1 id="hero-heading" className="max-w-[680px] text-[2.5rem] font-semibold leading-[1.13] tracking-[-0.045em] text-navy sm:text-5xl xl:text-[3.5rem]">
            Technology for the way<br className="hidden xl:block" /> we work and live.
          </h1>
          <span aria-hidden="true" className="mt-6 block h-[3px] w-12 bg-blue" />
          <p className="mt-6 max-w-[570px] text-base leading-[1.85] text-slate-700 sm:text-lg">
            Running a business. Finding the right help. Knowing what to trust.
            We build software to make these everyday challenges simpler.
            Designed in Africa, with possibilities beyond it.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-5">
            <Link href="/products" className="inline-flex min-h-12 items-center justify-center gap-4 rounded-sm bg-blue px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-navy focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue">
              Explore our products <ArrowRight aria-hidden="true" className="size-4" />
            </Link>
            <Link href="/about" className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-navy underline decoration-slate-300 underline-offset-4 transition-colors hover:text-blue">
              Get to know us <ArrowRight aria-hidden="true" className="size-4" />
            </Link>
          </div>
          <figure className="mt-10 sm:mt-12">
            <div className="relative aspect-[16/9] overflow-hidden rounded-sm bg-slate-100">
              <Image
                src="/vett.jpg"
                alt="People at the Anyworks365 exhibition stand wearing branded shirts."
                fill
                priority
                sizes="(min-width: 1280px) 760px, (min-width: 1024px) 56vw, (min-width: 640px) 90vw, 100vw"
                className="object-cover object-[center_42%]"
              />
            </div>
            <figcaption className="mt-3 text-xs leading-relaxed text-slate-500">
              Out in the world. Anyworks365 at an industry exhibition.
            </figcaption>
          </figure>
        </div>

        <aside aria-labelledby="hero-products-heading" className="self-start rounded-sm border border-slate-200 bg-white">
          <div className="border-b border-slate-100 px-6 pt-6 pb-5 sm:px-7">
            <h2 id="hero-products-heading" className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-600">Explore our ecosystem</h2>
            <p className="mt-2 text-sm text-slate-500">Different needs. Connected possibilities.</p>
          </div>
          <ul className="divide-y divide-slate-100">
            {productSummaries.map((item) => {
              const product = products.find((product) => product.slug === item.slug);
              if (!product) return null;
              const Icon = "icon" in item ? item.icon : null;
              return (
                <li key={item.slug}>
                  <Link href={product.url} className="group flex min-h-[86px] items-center gap-4 px-6 py-4 transition-colors hover:bg-slate-50 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-blue sm:px-7">
                    {item.image ? (
                      <Image
                        src={item.image}
                        alt=""
                        width={36}
                        height={36}
                        className="size-9 shrink-0 rounded-full object-cover"
                      />
                    ) : Icon ? (
                      <Icon aria-hidden="true" strokeWidth={1.6} className={`size-7 shrink-0 ${item.color}`} />
                    ) : null}
                    <div className="min-w-0 flex-1">
                      <h3 className="text-[15px] font-semibold text-navy group-hover:text-blue">{item.label}</h3>
                      {product.status === "Coming Soon" && <span className="mt-1 inline-block rounded-sm bg-amber-50 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-amber-700">Coming Soon</span>}
                      <p className="mt-1 text-[13px] leading-relaxed text-slate-600">{item.description}</p>
                    </div>
                    <ChevronRight aria-hidden="true" className="size-4 shrink-0 text-slate-400 group-hover:text-blue" />
                  </Link>
                </li>
              );
            })}
          </ul>
          <div className="border-t border-slate-200 px-6 py-5 sm:px-7">
            <Link href="/products" className="inline-flex items-center gap-3 text-sm font-semibold text-blue hover:underline">
              View all products <ArrowRight aria-hidden="true" className="size-4" />
            </Link>
            <p className="mt-3 text-xs leading-relaxed text-slate-500">Explore product plans and intended capabilities. Availability varies by product.</p>
          </div>
        </aside>
      </div>
    </section>
  );
}
