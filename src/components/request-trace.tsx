import type { Profile } from "@/types/content";

function synchronousMs(steps: Profile["trace"]["steps"]) {
  return steps.reduce((total, step) => {
    const value = Number.parseFloat(step.timing);
    return Number.isFinite(value) && /^\d/.test(step.timing) ? total + value : total;
  }, 0);
}

/**
 * The request path, stated rather than claimed: every stage of a write
 * endpoint and what it costs. This is the site's thesis about the work.
 */
export function RequestTrace({ trace }: { trace: Profile["trace"] }) {
  const total = synchronousMs(trace.steps);

  return (
    <div className="overflow-hidden rounded-xl border border-line bg-surface/50">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line px-4 py-3 sm:px-5">
        <div className="flex items-center gap-2.5 font-mono text-[0.8125rem]">
          <span className="rounded-[4px] bg-accent-muted px-1.5 py-0.5 text-[0.6875rem] font-semibold tracking-wider text-accent">
            {trace.method}
          </span>
          <span className="text-foreground/85">{trace.endpoint}</span>
        </div>
        <p className="data text-muted-foreground">
          {total > 0 ? `≈ ${total} ms sync` : "trace"}
        </p>
      </div>

      <ol className="grid sm:grid-cols-2 lg:grid-cols-5">
        {trace.steps.map((step, index) => (
          <li
            key={step.label}
            className="relative border-b border-line px-4 py-4 last:border-b-0 sm:border-r sm:border-b-0 sm:last:border-r-0 sm:[&:nth-child(2n)]:border-r-0 lg:[&:nth-child(2n)]:border-r lg:last:border-r-0"
          >
            <span
              aria-hidden
              className="absolute left-4 top-0 h-px w-6 bg-accent/60"
            />
            <div className="flex items-baseline justify-between gap-2">
              <p className="font-display text-[0.9375rem] font-medium tracking-[-0.01em]">
                {step.label}
              </p>
              <span className="font-mono text-[0.6875rem] tabular-nums text-accent">
                {step.timing}
              </span>
            </div>
            <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">
              {step.detail}
            </p>
            <span className="sr-only">Step {index + 1}</span>
          </li>
        ))}
      </ol>

      <p className="border-t border-line px-4 py-3 text-xs leading-relaxed text-muted-foreground sm:px-5">
        {trace.note}
      </p>
    </div>
  );
}
