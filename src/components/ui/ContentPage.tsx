import type { ReactNode } from "react";
import { FadeInSection } from "./motion";
import { CTASection } from "./CTASection";

export function PageHero({ eyebrow, title, description }: { eyebrow: string; title: ReactNode; description: string }) {
  return (
    <section className="site-page-hero">
      <div className="site-container">
        <FadeInSection>
          <p className="site-eyebrow">{eyebrow}</p>
          <h1>{title}</h1>
          <p className="site-page-intro">{description}</p>
        </FadeInSection>
      </div>
    </section>
  );
}

export function ContentPage({ eyebrow, title, description, children }: { eyebrow: string; title: string; description: string; children?: ReactNode }) {
  return <>
    <PageHero eyebrow={eyebrow} title={title} description={description} />
    {children && <section className="site-page-content"><div className="site-container">{children}</div></section>}
    <CTASection />
  </>;
}

export function ContentCard({ title, children }: { title: string; children: ReactNode }) {
  return <article className="site-card"><h2>{title}</h2><div className="site-card-copy">{children}</div></article>;
}
