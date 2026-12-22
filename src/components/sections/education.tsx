import { SplitSection } from "@/components/ui/layout";
import { getEducation } from "@/lib/content";

export function Education() {
  return (
    <SplitSection id="education" title="Education">
      {getEducation().map((entry) => (
        <article key={entry.degree}>
          <h3 className="text-2xl leading-tight">{entry.degree}</h3>
          <p className="mt-2 text-muted-foreground">
            {entry.institution}, {entry.location}. {entry.period}.
          </p>
          <p className="mt-5 max-w-[66ch] leading-relaxed">{entry.summary}</p>
        </article>
      ))}
    </SplitSection>
  );
}
