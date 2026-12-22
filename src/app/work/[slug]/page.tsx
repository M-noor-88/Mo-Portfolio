import { Suspense } from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { MetricList } from "@/components/projects/metric-list";
import { ProjectVisual } from "@/components/projects/project-visual";
import { RepoLink } from "@/components/projects/repo-link";
import { Container } from "@/components/ui/layout";
import { getNextProject, getProjectBySlug, getProjects } from "@/lib/content";
import { cn } from "@/lib/utils";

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
      images: ["/opengraph-image.jpg"],
    },
  };
}

/**
 * The slug is read inside the Suspense boundary below, so the page shell is
 * shared across every case study and can be prefetched.
 */
async function CaseStudy({
  params,
}: Pick<PageProps<"/work/[slug]">, "params">) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) notFound();

  const next = getNextProject(slug);
  const brief = [
    { title: "The problem", detail: project.problem },
    { title: "What it does now", detail: project.delivered },
    { title: "My role", detail: project.role },
  ];

  return (
    <article>
      <header className="pt-8 sm:pt-10">
        <Link
          href="/#projects"
          className="inline-flex items-center gap-2 py-2 text-muted-foreground transition-colors hover:text-foreground"
        >
          <ArrowLeft className="size-4" aria-hidden />
          All projects
        </Link>
        <div className="mt-5 grid gap-7 lg:grid-cols-[1fr_auto] lg:items-end lg:gap-14">
          <div>
            <h1 className="max-w-[20ch] text-[clamp(2.25rem,5vw,3.75rem)] leading-[1.04] tracking-[-0.03em]">
              {project.title}
            </h1>
            <p className="mt-5 max-w-[56ch] text-xl leading-relaxed text-muted-foreground">
              {project.summary}
            </p>
          </div>
          <div>
            <RepoLink project={project} />
          </div>
        </div>
      </header>

      <div className="mt-10">
        <ProjectVisual
          project={project}
          sizes="(min-width: 1216px) 1152px, 100vw"
          preload
        />
      </div>

      <section aria-label="Summary" className="mt-12 grid gap-9 md:grid-cols-3 md:gap-10">
        {brief.map((item) => (
          <div key={item.title}>
            <h2 className="text-xl">{item.title}</h2>
            <p className="mt-3 leading-relaxed">{item.detail}</p>
          </div>
        ))}
      </section>

      <MetricList
        metrics={project.metrics}
        className="mt-10 grid gap-x-10 gap-y-2 space-y-0 border-y border-line py-6 md:grid-cols-3"
      />

      {project.gallery.length > 0 ? (
        <section className="mt-16 sm:mt-20">
          <h2 className="text-3xl">Inside the product</h2>
          <div className="mt-8 grid gap-x-8 gap-y-10 md:grid-cols-2">
            {project.gallery.map((image) => (
              <figure key={image.src} className={cn(image.wide && "md:col-span-2")}>
                <a
                  href={image.src}
                  target="_blank"
                  rel="noreferrer noopener"
                  aria-label={`Open full size: ${image.alt}`}
                  className="block rounded-xl"
                >
                  <Image
                    src={image.src}
                    width={image.width}
                    height={image.height}
                    alt={image.alt}
                    sizes={
                      image.wide
                        ? "(min-width: 1216px) 1152px, 100vw"
                        : "(min-width: 1216px) 560px, (min-width: 768px) 48vw, 100vw"
                    }
                    className="w-full rounded-xl border border-line transition-colors hover:border-line-strong"
                  />
                </a>
                <figcaption className="mt-3 text-[0.9375rem] leading-relaxed text-muted-foreground">
                  {image.caption}
                </figcaption>
              </figure>
            ))}
          </div>
        </section>
      ) : null}

      <section className="mt-16 sm:mt-20">
        <h2 className="text-3xl">Decisions that mattered</h2>
        <div className="mt-8 grid gap-x-14 gap-y-9 md:grid-cols-2">
          {project.decisions.map((decision) => (
            <div key={decision.title}>
              <h3 className="text-xl leading-snug">{decision.title}</h3>
              <p className="mt-2.5 max-w-[58ch] leading-relaxed text-muted-foreground">
                {decision.detail}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="mt-16 sm:mt-20">
        <h2 className="text-3xl">Architecture</h2>
        <p className="mt-4 max-w-[70ch] leading-relaxed">
          <span className="text-muted-foreground">Built with</span>{" "}
          {project.stack.join(", ")}.
        </p>
        <div
          className="mt-7 overflow-x-auto"
          tabIndex={0}
          role="region"
          aria-label="Architecture diagram"
        >
          {/* eslint-disable-next-line @next/next/no-img-element -- SVG needs no optimization */}
          <img
            src={project.architecture.src}
            alt={project.architecture.alt}
            loading="lazy"
            className="w-full min-w-[56rem]"
          />
        </div>
      </section>

      <nav aria-label="Next project" className="mt-16 border-t border-line pt-8 sm:mt-20">
        <Link
          href={`/work/${next.slug}`}
          prefetch={true}
          className="group inline-flex flex-wrap items-center gap-x-3 gap-y-1 py-2 font-display text-2xl font-semibold tracking-[-0.02em]"
        >
          <span className="text-muted-foreground">Next:</span>
          <span className="underline decoration-accent decoration-[3px] underline-offset-[6px] group-hover:decoration-foreground">
            {next.title}
          </span>
          <ArrowRight className="size-5" aria-hidden />
        </Link>
      </nav>
    </article>
  );
}

export default function CaseStudyPage({ params }: PageProps<"/work/[slug]">) {
  return (
    <>
      <SiteHeader />
      <main id="main" className="flex-1">
        <Container className="pb-16 sm:pb-20">
          <Suspense fallback={<div className="min-h-screen" />}>
            <CaseStudy params={params} />
          </Suspense>
        </Container>
      </main>
      <SiteFooter />
    </>
  );
}
