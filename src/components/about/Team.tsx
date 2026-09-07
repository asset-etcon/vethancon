import Image from "next/image";
import { FadeInSection, StaggerGroup, StaggerItem } from "@/components/ui/motion";
import { teamMembers } from "@/lib/data/team";

const avatarGradients = [
  "from-blue to-cyan",
  "from-navy to-blue",
  "from-cyan to-navy",
  "from-blue to-navy",
  "from-cyan to-blue",
  "from-navy to-cyan",
];

export function Team() {
  return (
    <section className="bg-background px-4 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
<FadeInSection className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-blue/20 bg-lightblue px-3.5 py-1.5 text-xs font-semibold uppercase tracking-wider text-blue">
              <span className="size-1.5 rounded-full bg-cyan" />
              The team
            </span>
            <h2 className="mt-4 text-3xl font-bold tracking-tight text-navy sm:text-4xl">
              The People Behind VethanCon Technologies.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-muted sm:text-lg">
              A focused team of builders, designers and problem solvers turning
              ideas into products.
            </p>
          </div>
          <span className="hidden shrink-0 text-sm font-medium text-muted md:block">
            {String(teamMembers.length).padStart(2, "0")} members
          </span>
        </FadeInSection>

        <StaggerGroup className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {teamMembers.map((member, index) => (
            <StaggerItem key={member.name} className="h-full">
              <article className="group relative h-full overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-[0_1px_2px_rgba(16,24,40,0.04),0_14px_30px_-14px_rgba(8,22,52,0.12)] transition-all duration-300 hover:-translate-y-1.5 hover:border-blue/20 hover:shadow-[0_2px_4px_rgba(16,24,40,0.06),0_24px_48px_-16px_rgba(8,126,232,0.3)]">
                <div className="pointer-events-none absolute inset-x-0 top-0 z-10 h-1 bg-gradient-to-r from-blue via-cyan to-transparent opacity-60" />

                <div className="relative aspect-[4/5] overflow-hidden bg-gradient-to-br from-lightblue to-secondary">
                  {member.image ? (
                    <Image
                      src={member.image}
                      alt={`Portrait of ${member.name}`}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-contain object-top transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                  ) : (
                    <span className="flex h-full w-full items-center justify-center">
                      <span
                        className={`flex size-24 items-center justify-center rounded-2xl bg-gradient-to-br ${avatarGradients[index % avatarGradients.length]} text-2xl font-bold tracking-tight text-white shadow-lg shadow-blue/20`}
                        aria-hidden
                      >
                        {member.initials}
                      </span>
                    </span>
                  )}
                  <span className="absolute right-4 top-4 rounded-lg bg-white/80 px-2.5 py-1 text-xs font-semibold tabular-nums text-navy backdrop-blur">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </div>

                <div className="flex items-center justify-between gap-4 border-t border-slate-100 p-6">
                  <div className="min-w-0">
                    <h3 className="truncate text-base font-semibold text-navy">
                      {member.name}
                    </h3>
                    <p className="mt-1.5 text-sm font-medium text-slate-600">
                      {member.role}
                    </p>
                  </div>
                  <span className="grid size-8 shrink-0 place-items-center rounded-full border border-slate-200 text-slate-400 transition-colors duration-300 group-hover:border-blue/30 group-hover:text-blue">
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="size-3.5"
                      aria-hidden
                    >
                      <path d="M7 17 17 7" />
                      <path d="M8 7h9v9" />
                    </svg>
                  </span>
                </div>
              </article>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </div>
    </section>
  );
}