import { SplitSection } from "@/components/ui/layout";
import { getSkillGroups } from "@/lib/content";

export function Skills() {
  return (
    <SplitSection id="skills" title="Skills">
      <dl className="space-y-5">
        {getSkillGroups().map((group) => (
          <div key={group.title} className="grid gap-1 sm:grid-cols-[14rem_1fr] sm:gap-6">
            <dt className="text-muted-foreground">{group.title}</dt>
            <dd className="text-[1.0625rem] leading-relaxed">
              {group.items.join(", ")}
            </dd>
          </div>
        ))}
      </dl>
    </SplitSection>
  );
}
