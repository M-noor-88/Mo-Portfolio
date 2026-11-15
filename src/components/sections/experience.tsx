import { GlassLink } from "@/components/ui/glass-button";
import { Section, SectionHeading } from "@/components/ui/layout";
import { getExperience, getProcess, getProfile } from "@/lib/content";

export function Experience() {
  const roles = getExperience();
  const process = getProcess();
  const profile = getProfile();

  return (
    <Section id="experience">
      <SectionHeading
        title="Experience"
        description="Software delivery from requirements analysis to production release — including the debugging and maintenance that follow."
        action={
          profile.resumeUrl ? (
            <GlassLink href={profile.resumeUrl} variant="secondary" size="sm">
              Download CV
            </GlassLink>
          ) : undefined
        }
      />

      <ol className="grid gap-px overflow-hidden rounded-xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
        {process.map((step, index) => (
          <li key={step.title} className="bg-background px-5 py-5">
            <div className="flex items-baseline gap-2.5">
              <span className="font-mono text-[0.6875rem] tabular-nums text-accent">
                {String(index + 1).padStart(2, "0")}
              </span>
              <h3 className="font-display text-[0.95rem] font-medium tracking-[-0.01em]">
                {step.title}
              </h3>
            </div>
            <p className="mt-2 text-[0.8125rem] leading-relaxed text-muted-foreground">
              {step.detail}
            </p>
          </li>
        ))}
      </ol>

      <div className="mt-14">
        {roles.map((role) => (
          <article
            key={`${role.role}-${role.period}`}
            className="grid gap-7 border-t border-line py-10 first:border-t-0 first:pt-0 lg:grid-cols-[15rem_1fr] lg:gap-14"
          >
            <div>
              <p className="font-mono text-xs tracking-[0.02em] text-accent">
                {role.period}
              </p>
              <p className="mt-2 text-sm text-foreground/85">{role.organization}</p>
              <p className="mt-1 text-xs text-muted-foreground">{role.location}</p>

              <ul className="mt-5 flex flex-wrap gap-1.5">
                {role.focus.map((item) => (
                  <li
                    key={item}
                    className="rounded-full border border-line bg-surface/60 px-2.5 py-1 font-mono text-[0.6875rem] text-muted-foreground"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-xl font-semibold tracking-[-0.02em] sm:text-2xl">
                {role.role}
              </h3>
              <p className="measure mt-3 text-sm leading-relaxed text-muted-foreground">
                {role.summary}
              </p>

              <ul className="mt-6 grid gap-x-10 gap-y-3.5 sm:grid-cols-2">
                {role.bullets.map((bullet) => (
                  <li
                    key={bullet}
                    className="relative pl-4 text-[0.8125rem] leading-relaxed text-foreground/75"
                  >
                    <span
                      aria-hidden
                      className="absolute left-0 top-[0.6em] h-px w-2 bg-accent/70"
                    />
                    {bullet}
                  </li>
                ))}
              </ul>
            </div>
          </article>
        ))}
      </div>
    </Section>
  );
}
