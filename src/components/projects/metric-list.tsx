import { cn } from "@/lib/utils";
import type { Project } from "@/types/content";

export function MetricList({
  metrics,
  className,
}: {
  metrics: Project["metrics"];
  className?: string;
}) {
  return (
    <ul className={cn("space-y-1.5", className)}>
      {metrics.map((metric) => (
        <li key={metric.label} className="leading-relaxed text-muted-foreground">
          <strong className="font-semibold text-foreground tabular-nums">
            {metric.value}
          </strong>{" "}
          {metric.label}
        </li>
      ))}
    </ul>
  );
}
