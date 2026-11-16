import { Section, SectionHeading } from "@/components/ui/layout";
import { getEducation } from "@/lib/content";

export function Education() {
  const entries = getEducation();

  return (
    <Section id="education">
      <SectionHeading
        title="Education"
        description="The formal training behind the work, and the study I keep doing to stay current with the stack."
      />

      <div>
        {entries.map((entry) => (
          <article
            key={`${entry.degree}-${entry.period}`}
            className="grid gap-7 border-t border-line py-10 first:border-t-0 first:pt-0 lg:grid-cols-[15rem_1fr] lg:gap-14"
          >
            <div>
              <p className="font-mono text-xs tracking-[0.02em] text-accent">
                {entry.period}
              </p>
              <p className="mt-2 text-sm text-foreground/85">{entry.institution}</p>
              <p className="mt-1 text-xs text-muted-foreground">{entry.location}</p>

              <ul className="mt-5 flex flex-wrap gap-1.5">
                {entry.focus.map((item) => (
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
                {entry.degree}
              </h3>
              <p className="measure mt-3 text-sm leading-relaxed text-muted-foreground">
                {entry.summary}
              </p>

              <ul className="mt-6 grid gap-x-10 gap-y-3.5 sm:grid-cols-2">
                {entry.highlights.map((highlight) => (
                  <li
                    key={highlight}
                    className="relative pl-4 text-[0.8125rem] leading-relaxed text-foreground/75"
                  >
                    <span
                      aria-hidden
                      className="absolute left-0 top-[0.6em] h-px w-2 bg-accent/70"
                    />
                    {highlight}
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
