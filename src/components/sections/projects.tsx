import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Section, SectionHeading } from "@/components/ui/layout";
import { getProjects } from "@/lib/content";

export function Projects() {
  const projects = getProjects();

  return (
    <Section id="projects">
      <SectionHeading
        title="Case studies"
        description="Three systems, the constraints they came with, and the specific work I owned. Each opens into the architecture and the decisions behind it."
      />

      <ol className="border-t border-line">
        {projects.map((project) => (
          <li key={project.slug}>
            <Link
              href={`/work/${project.slug}`}
              prefetch={true}
              className="group grid gap-7 border-b border-line py-8 transition-colors hover:bg-surface/40 sm:px-3 lg:grid-cols-[1fr_16rem] lg:gap-12 lg:py-10"
            >
              <div>
                <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1.5">
                  <h3 className="text-xl font-semibold tracking-[-0.025em] transition-colors group-hover:text-accent sm:text-2xl">
                    {project.title}
                  </h3>
                  <span className="data text-muted-foreground">{project.kind}</span>
                </div>

                <p className="measure mt-3 text-sm leading-relaxed text-muted-foreground">
                  {project.summary}
                </p>

                <ul className="mt-5 flex flex-wrap gap-1.5">
                  {project.stack.slice(0, 6).map((item) => (
                    <li
                      key={item}
                      className="rounded-full border border-line px-2.5 py-1 font-mono text-[0.6875rem] text-muted-foreground"
                    >
                      {item}
                    </li>
                  ))}
                  {project.stack.length > 6 ? (
                    <li className="rounded-full border border-line px-2.5 py-1 font-mono text-[0.6875rem] text-muted-foreground">
                      +{project.stack.length - 6}
                    </li>
                  ) : null}
                </ul>

                <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-medium text-foreground/85 transition-colors group-hover:text-accent">
                  Read the case study
                  <ArrowUpRight
                    className="size-4 transition-transform duration-300 ease-out group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    aria-hidden
                  />
                </span>
              </div>

              <div className="lg:border-l lg:border-line lg:pl-8">
                <p className="font-display text-[1.65rem] font-semibold leading-tight tracking-[-0.03em]">
                  {project.metrics[0]?.value}
                </p>
                <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">
                  {project.metrics[0]?.label}
                </p>
                <p className="data mt-6 text-muted-foreground">{project.year}</p>
              </div>
            </Link>
          </li>
        ))}
      </ol>

      <p className="mt-6 max-w-[62ch] text-xs leading-relaxed text-muted-foreground">
        Figures are the ones recorded for each project, with the method noted in
        the case study. Where a number could not be measured, the outcome is
        described rather than estimated.
      </p>
    </Section>
  );
}
