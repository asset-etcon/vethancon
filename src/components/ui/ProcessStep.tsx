import type { LucideIcon } from "lucide-react";

interface ProcessStepProps {
  number: string;
  title: string;
  description: string;
  icon: LucideIcon;
}

export function ProcessStep({
  number,
  title,
  description,
  icon: Icon,
}: ProcessStepProps) {
  return (
    <div className="relative flex flex-col gap-4">
      <div className="flex items-center gap-4">
        <span className="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-lightblue to-secondary text-blue ring-1 ring-blue/10">
          <Icon className="size-5" />
        </span>
        <span className="text-4xl font-extrabold tabular-nums tracking-tight text-slate-200 sm:text-5xl">
          {number}
        </span>
      </div>
      <h3 className="text-lg font-semibold text-navy">{title}</h3>
      <p className="text-sm leading-relaxed text-muted">{description}</p>
    </div>
  );
}