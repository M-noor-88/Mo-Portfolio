import { Section, SectionHeading } from "@/components/ui/layout";
import { getProfile } from "@/lib/content";

export function Brief() {
  const profile = getProfile();

  return (
    <Section id="brief">
      <SectionHeading
        title="Where I fit, and how I work"
        description="A Software engineer's job is mostly decisions made before the first line of code — about boundaries, data, and what happens when something fails."
      />

      <div className="grid gap-12 lg:grid-cols-[1.05fr_1fr] lg:gap-16">
        <div>
          <p className="measure prose-body">{profile.summary}</p>

          <div className="mt-10">
            <p className="data text-muted-foreground">Roles I am suited for</p>
            <ul className="mt-4 border-t border-line">
              {profile.suitedFor.map((role) => (
                <li
                  key={role.title}
                  className="group grid gap-1.5 border-b border-line py-4 sm:grid-cols-[12rem_1fr] sm:gap-6"
                >
                  <p className="font-display text-[0.95rem] font-medium tracking-[-0.01em] text-foreground transition-colors group-hover:text-accent">
                    {role.title}
                  </p>
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {role.detail}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="lg:pt-1">
          <p className="data text-muted-foreground">Engineering principles</p>
          <dl className="mt-4 grid gap-px overflow-hidden rounded-xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-1">
            {profile.principles.map((principle) => (
              <div key={principle.title} className="bg-background px-5 py-5">
                <dt className="flex items-baseline gap-2.5">
                  <span aria-hidden className="size-1.5 rounded-full bg-accent" />
                  <span className="font-display text-[0.95rem] font-medium tracking-[-0.01em]">
                    {principle.title}
                  </span>
                </dt>
                <dd className="mt-2 pl-4 text-sm leading-relaxed text-muted-foreground">
                  {principle.detail}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </Section>
  );
}
