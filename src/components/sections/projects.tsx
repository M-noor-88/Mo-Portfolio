import { MetricList } from "@/components/projects/metric-list";
import { ProjectVisual } from "@/components/projects/project-visual";
import { RepoLink } from "@/components/projects/repo-link";
import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/layout";
import { getProjects } from "@/lib/content";

export function Projects() {
  return (
    <section id="projects" className="py-16 sm:py-24">
      <Container>
        <h2 className="text-4xl sm:text-5xl">Projects</h2>
        <p className="mt-4 max-w-[58ch] text-lg leading-relaxed text-muted-foreground">
          Three business systems, based on real commercial work. The code is
          public, and all data in the screenshots is fictional.
        </p>

        <div className="mt-12 space-y-16 sm:mt-16 sm:space-y-24">
          {getProjects().map((project) => (
            <article
              key={project.slug}
              className="grid gap-7 lg:grid-cols-[1.45fr_1fr] lg:gap-14"
            >
              <ProjectVisual
                project={project}
                sizes="(min-width: 1216px) 660px, (min-width: 1024px) 56vw, 100vw"
              />
              <div className="self-center">
                <h3 className="text-[1.75rem] leading-tight">{project.title}</h3>
                <p className="mt-2 font-medium text-accent-ink">{project.kind}</p>
                <p className="mt-4 text-[1.0625rem] leading-relaxed">
                  {project.summary}
                </p>
                <MetricList metrics={project.metrics} className="mt-5" />
                <div className="mt-7 flex flex-wrap gap-3">
                  <ButtonLink href={`/work/${project.slug}`}>
                    <span>
                      Read more<span className="sr-only"> about {project.title}</span>
                    </span>
                  </ButtonLink>
                  <RepoLink project={project} />
                </div>
              </div>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
