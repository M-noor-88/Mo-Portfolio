import type { ProjectMetric } from "@/types/content";

/**
 * Every figure ships with the method that produced it, so a reader can judge
 * the claim instead of trusting the number.
 */
export function MetricGrid({ metrics }: { metrics: ProjectMetric[] }) {
  return (
    <dl className="mt-7 grid gap-px overflow-hidden rounded-xl border border-line bg-line sm:grid-cols-3">
      {metrics.map((metric) => (
        <div key={metric.label} className="bg-background px-5 py-5">
          <dt className="sr-only">{metric.label}</dt>
          <dd>
            <p className="font-display text-xl font-semibold leading-tight tracking-[-0.02em] text-accent">
              {metric.value}
            </p>
            <p className="mt-1.5 text-[0.8125rem] leading-snug text-foreground/80">
              {metric.label}
            </p>
            <p className="mt-3 border-t border-line pt-3 text-[0.6875rem] leading-relaxed text-muted-foreground">
              {metric.basis}
            </p>
          </dd>
        </div>
      ))}
    </dl>
  );
}
