import { GitHubIcon } from "@/components/ui/brand-icons";
import { ButtonLink } from "@/components/ui/button";
import type { Project } from "@/types/content";

export function RepoLink({ project }: { project: Project }) {
  return (
    <ButtonLink href={project.repoUrl} variant="secondary">
      <GitHubIcon className="size-[1.125rem]" />
      <span>
        Code on GitHub<span className="sr-only">: {project.title}</span>
      </span>
    </ButtonLink>
  );
}
