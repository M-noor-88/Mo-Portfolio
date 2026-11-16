import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { ArchitectureLayers } from "@/components/projects/architecture-layers";
import { MetricGrid } from "@/components/projects/metric-grid";
import { GlassLink } from "@/components/ui/glass-button";
import { Container } from "@/components/ui/layout";
import {
  getAdjacentProjects,
  getProjectBySlug,
  getProjects,
} from "@/lib/content";

export function generateStaticParams() {
  return getProjects().map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/work/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) return {};

  return {
    title: project.title,
    description: project.summary,
    openGraph: {
      title: project.title,
      description: project.summary,
      type: "article",
    },
  };
}

function SubHeading({ children }: { children: string }) {
  return (
    <h2 className="text-[1.35rem] font-semibold tracking-[-0.025em] sm:text-[1.55rem]">
      {children}
    </h2>
  );
}

/**
 * The slug belongs to a single URL, so it is read inside the Suspense boundary
 * below. That keeps the route's shell (header, footer, container) shared across
 * every case study, and lets `<Link prefetch={true}>` resolve the slug ahead of
 * the click.
 */
async function CaseStudy({
  params,
}: Pick<PageProps<"/work/[slug]">, "params">) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) notFound();

  const adjacent = getAdjacentProjects(slug);

  return (
    <>
      <article>
        <header className="border-b border-line pb-10 pt-10 sm:pt-14">
          <Link
            href="/#projects"
            className="inline-flex items-center gap-2 font-mono text-[0.6875rem] uppercase tracking-[0.14em] text-muted-foreground transition-colors hover:text-accent"
          >
            <ArrowLeft className="size-3.5" aria-hidden />
            All case studies
          </Link>

          <div className="mt-7 flex flex-col gap-2 sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-3">
            <span className="data text-accent">{project.kind}</span>
            <span
              aria-hidden
              className="hidden h-3 w-px bg-line-strong sm:block"
            />
            <span className="font-mono text-[0.6875rem] text-muted-foreground">
              {project.year}
            </span>
          </div>

          <h1 className="mt-3 max-w-[24ch] text-[clamp(2rem,5vw,3.25rem)] font-semibold leading-[1.02] tracking-[-0.035em]">
            {project.title}
          </h1>

          <p className="measure mt-5 text-base leading-[1.7] text-foreground/80 sm:text-[1.0625rem]">
            {project.summary}
          </p>
        </header>

        <div className="grid gap-12 pt-10 lg:grid-cols-[1fr_17rem] lg:gap-20">
          <aside className="lg:order-2 lg:sticky lg:top-24 lg:self-start">
            <div className="rounded-xl border border-line bg-surface/40 p-5">
              <p className="data text-muted-foreground">At a glance</p>

              <dl className="mt-4 space-y-4">
                <div>
                  <dt className="data text-muted-foreground">Role</dt>
                  <dd className="mt-1 text-sm leading-snug text-foreground/85">
                    {project.role}
                  </dd>
                </div>
                <div>
                  <dt className="data text-muted-foreground">Timeline</dt>
                  <dd className="mt-1 text-sm text-foreground/85">
                    {project.year}
                  </dd>
                </div>
                <div>
                  <dt className="data text-muted-foreground">Scope</dt>
                  <dd className="mt-1 text-sm leading-snug text-foreground/85">
                    {project.scope}
                  </dd>
                </div>
              </dl>

              <p className="data mt-6 text-muted-foreground">Stack</p>
              <ul className="mt-3 flex flex-wrap gap-1.5">
                {project.stack.map((item) => (
                  <li
                    key={item}
                    className="rounded-md border border-line px-2 py-1 font-mono text-[0.6875rem] text-foreground/75"
                  >
                    {item}
                  </li>
                ))}
              </ul>

              <div className="mt-6 border-t border-line pt-4">
                <GlassLink href="/#contact" variant="primary" size="sm">
                  Discuss this work
                  <ArrowUpRight className="size-3.5" aria-hidden />
                </GlassLink>
              </div>
            </div>
          </aside>

          <div className="space-y-12 lg:order-1">
            <section>
              <SubHeading>The problem</SubHeading>
              <p className="measure mt-4 text-[0.9375rem] leading-[1.75] text-foreground/78">
                {project.problem}
              </p>
            </section>

            <section>
              <SubHeading>Constraints</SubHeading>
              <ul className="mt-4 border-t border-line">
                {project.constraints.map((constraint) => (
                  <li
                    key={constraint}
                    className="relative border-b border-line py-3 pl-5 text-[0.875rem] leading-relaxed text-foreground/75"
                  >
                    <span
                      aria-hidden
                      className="absolute left-0 top-[1.15rem] size-1 rounded-full bg-accent/70"
                    />
                    {constraint}
                  </li>
                ))}
              </ul>
            </section>

            <section>
              <SubHeading>What I built</SubHeading>
              <ol className="mt-6 space-y-7">
                {project.approach.map((step, index) => (
                  <li
                    key={step.title}
                    className="grid gap-2 sm:grid-cols-[2.25rem_1fr] sm:gap-4"
                  >
                    <span className="font-mono text-[0.6875rem] tabular-nums text-accent sm:pt-1">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <div>
                      <h3 className="font-display text-[1.0625rem] font-medium tracking-[-0.015em]">
                        {step.title}
                      </h3>
                      <p className="measure mt-2 text-[0.875rem] leading-[1.7] text-muted-foreground">
                        {step.detail}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>
            </section>

            <section>
              <SubHeading>Architecture</SubHeading>
              <ArchitectureLayers layers={project.architecture} />
            </section>

            <section>
              <SubHeading>Measured outcome</SubHeading>
              <MetricGrid metrics={project.metrics} />
              <p className="measure mt-6 text-[0.9375rem] leading-[1.75] text-foreground/78">
                {project.outcome}
              </p>
            </section>
          </div>
        </div>
      </article>

      {adjacent ? (
        <nav
          aria-label="More case studies"
          className="mt-16 grid gap-px overflow-hidden rounded-xl border border-line bg-line sm:grid-cols-2"
        >
          <Link
            href={`/work/${adjacent.previous.slug}`}
            prefetch={true}
            className="group bg-background px-5 py-6 transition-colors hover:bg-surface/60"
          >
            <span className="flex items-center gap-2 font-mono text-[0.6875rem] uppercase tracking-[0.14em] text-muted-foreground">
              <ArrowLeft className="size-3.5" aria-hidden />
              Previous
            </span>
            <p className="mt-2 font-display text-base font-medium tracking-[-0.015em] transition-colors group-hover:text-accent">
              {adjacent.previous.title}
            </p>
          </Link>
          <Link
            href={`/work/${adjacent.next.slug}`}
            prefetch={true}
            className="group bg-background px-5 py-6 text-right transition-colors hover:bg-surface/60"
          >
            <span className="flex items-center justify-end gap-2 font-mono text-[0.6875rem] uppercase tracking-[0.14em] text-muted-foreground">
              Next
              <ArrowRight className="size-3.5" aria-hidden />
            </span>
            <p className="mt-2 font-display text-base font-medium tracking-[-0.015em] transition-colors group-hover:text-accent">
              {adjacent.next.title}
            </p>
          </Link>
        </nav>
      ) : null}
    </>
  );
}

function CaseStudyFallback() {
  return (
    <div aria-hidden className="animate-pulse">
      <div className="border-b border-line pb-10 pt-10 sm:pt-14">
        <div className="h-3 w-32 rounded bg-surface" />
        <div className="mt-7 h-3 w-24 rounded bg-surface" />
        <div className="mt-4 h-10 w-[min(24ch,80%)] rounded bg-surface" />
        <div className="mt-5 space-y-2.5">
          <div className="h-3.5 w-full rounded bg-surface" />
          <div className="h-3.5 w-3/4 rounded bg-surface" />
        </div>
      </div>
      <div className="grid gap-12 pt-10 lg:grid-cols-[1fr_17rem] lg:gap-20">
        <div className="space-y-4">
          <div className="h-5 w-40 rounded bg-surface" />
          <div className="h-3.5 w-full rounded bg-surface" />
          <div className="h-3.5 w-11/12 rounded bg-surface" />
          <div className="h-3.5 w-2/3 rounded bg-surface" />
        </div>
        <div className="h-56 rounded-xl border border-line bg-surface/40" />
      </div>
    </div>
  );
}

export default function CaseStudyPage({ params }: PageProps<"/work/[slug]">) {
  return (
    <>
      <SiteHeader />
      <main id="main" className="flex-1">
        <Container className="pb-20">
          <Suspense fallback={<CaseStudyFallback />}>
            <CaseStudy params={params} />
          </Suspense>
        </Container>
      </main>
      <SiteFooter />
    </>
  );
}
