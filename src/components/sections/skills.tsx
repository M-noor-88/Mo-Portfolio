import { Section, SectionHeading } from "@/components/ui/layout";
import { getSkillGroups } from "@/lib/content";
import { cn } from "@/lib/utils";

export function Skills() {
  const groups = getSkillGroups();

  return (
    <Section id="skills">
      <SectionHeading
        title="Toolkit"
        description="Grouped by where the work happens. Primary marks the stack I use every day; the rest is working depth, not a list of logos."
      />

      <div className="grid gap-px overflow-hidden rounded-xl border border-line bg-line md:grid-cols-2">
        {groups.map((group) => (
          <div
            key={group.id}
            className={cn(
              "bg-background px-5 py-6 sm:px-7 sm:py-7",
              group.primary && "bg-surface/50",
            )}
          >
            <div className="flex items-baseline justify-between gap-3">
              <h3 className="font-display text-[1.0625rem] font-medium tracking-[-0.015em]">
                {group.title}
              </h3>
              {group.primary ? (
                <span className="data shrink-0 text-accent">day to day</span>
              ) : null}
            </div>

            <p className="mt-2 max-w-[42ch] text-[0.8125rem] leading-relaxed text-muted-foreground">
              {group.summary}
            </p>

            <ul className="mt-5 flex flex-wrap gap-1.5">
              {group.items.map((item) => (
                <li
                  key={item}
                  className="rounded-md border border-line bg-background/60 px-2 py-1 font-mono text-[0.6875rem] leading-snug text-foreground/75"
                >
                  {item}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Section>
  );
}
