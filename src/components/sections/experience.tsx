import { SplitSection } from "@/components/ui/layout";
import { getExperience, getProfile } from "@/lib/content";

export function Experience() {
  return (
    <SplitSection id="experience" title="Experience">
      {getExperience().map((role) => (
        <article key={`${role.organization}-${role.period}`}>
          <h3 className="text-2xl leading-tight">
            {role.role}, {role.organization}
          </h3>
          <p className="mt-2 text-muted-foreground">
            {role.period}. {role.location}.
          </p>
          <p className="mt-5 max-w-[62ch] text-lg leading-relaxed">{role.summary}</p>
          <ul className="mt-4 max-w-[66ch] list-disc space-y-2 pl-5 leading-relaxed marker:text-accent-ink">
            {role.bullets.map((bullet) => (
              <li key={bullet}>{bullet}</li>
            ))}
          </ul>
        </article>
      ))}

      <h3 className="mt-12 text-xl">How I work</h3>
      <dl className="mt-5 grid gap-x-10 gap-y-6 md:grid-cols-3">
        {getProfile().principles.map((principle) => (
          <div key={principle.title}>
            <dt className="font-medium">{principle.title}</dt>
            <dd className="mt-1.5 leading-relaxed text-muted-foreground">
              {principle.detail}
            </dd>
          </div>
        ))}
      </dl>
    </SplitSection>
  );
}
