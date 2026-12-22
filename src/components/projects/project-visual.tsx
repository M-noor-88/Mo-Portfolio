import { ArrowRight } from "lucide-react";
import Image from "next/image";
import type { FlowRow, Project } from "@/types/content";

/** The work a system connects, one row per area of the business. */
function BusinessFlow({ rows }: { rows: FlowRow[] }) {
  return (
    <dl className="flex flex-col justify-center gap-7 rounded-xl bg-surface p-6 sm:gap-9 sm:p-9 lg:min-h-full">
      {rows.map((row) => (
        <div key={row.name}>
          <dt className="font-medium text-accent-ink">{row.name}</dt>
          <dd className="mt-2.5">
            <ol className="flex flex-wrap items-center gap-x-2.5 gap-y-2.5">
              {row.steps.map((step, index) => (
                <li key={step} className="flex items-center gap-2.5">
                  {index > 0 ? (
                    <ArrowRight
                      className="size-4 shrink-0 text-muted-foreground"
                      aria-hidden
                    />
                  ) : null}
                  <span className="rounded-md bg-background px-3 py-1.5 text-[0.9375rem] font-medium">
                    {step}
                  </span>
                </li>
              ))}
            </ol>
          </dd>
        </div>
      ))}
    </dl>
  );
}

/** Main screenshot of a project, or its business flow when it has none. */
export function ProjectVisual({
  project,
  sizes,
  preload,
}: {
  project: Project;
  sizes: string;
  preload?: boolean;
}) {
  if (project.cover) {
    return (
      <Image
        src={project.cover.src}
        width={project.cover.width}
        height={project.cover.height}
        alt={project.cover.alt}
        sizes={sizes}
        preload={preload}
        className="aspect-[16/10] w-full rounded-xl border border-line object-cover object-top"
      />
    );
  }

  return project.flow ? <BusinessFlow rows={project.flow} /> : null;
}
