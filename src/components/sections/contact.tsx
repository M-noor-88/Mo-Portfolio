import { ArrowUpRight, Mail } from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "@/components/ui/brand-icons";
import { CopyEmailButton } from "@/components/ui/copy-email";
import { GlassLink } from "@/components/ui/glass-button";
import { Section, SectionHeading } from "@/components/ui/layout";
import { getProfile } from "@/lib/content";

function LinkIcon({ label }: { label: string }) {
  const className = "size-3.5";
  if (label.toLowerCase() === "github") return <GitHubIcon className={className} />;
  if (label.toLowerCase() === "linkedin") return <LinkedInIcon className={className} />;
  return <Mail className={className} aria-hidden />;
}

export function Contact() {
  const profile = getProfile();

  return (
    <Section id="contact" className="border-t border-line">
      <SectionHeading
        title="Contact"
        description={profile.availability}
      />

      <div className="grid gap-10 lg:grid-cols-[1.15fr_1fr] lg:gap-16">
        <div>
          <p className="text-[clamp(1.4rem,2.6vw,1.9rem)] font-display font-medium leading-[1.35] tracking-[-0.02em]">
            If you need someone who can own a backend from schema to
            production, I would like to hear what you are building.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <GlassLink
              href={`mailto:${profile.email}`}
              variant="primary"
              size="lg"
            >
              <Mail className="size-4" aria-hidden />
              {profile.email}
            </GlassLink>
            <CopyEmailButton email={profile.email} />
          </div>

          <dl className="mt-10 grid gap-6 border-t border-line pt-5 sm:grid-cols-2">
            <div>
              <dt className="data text-muted-foreground">Location</dt>
              <dd className="mt-1.5 text-sm text-foreground/85">
                {profile.location}
              </dd>
            </div>
            <div>
              <dt className="data text-muted-foreground">Phone</dt>
              <dd className="mt-1.5 text-sm text-foreground/85">
                <a
                  href={`tel:${profile.phone.replace(/\s/g, "")}`}
                  className="transition-colors hover:text-accent"
                >
                  {profile.phone}
                </a>
              </dd>
            </div>
          </dl>
        </div>

        <div>
          <p className="data text-muted-foreground">Professional profiles</p>
          <ul className="mt-4 border-t border-line">
            {profile.links.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  target={link.href.startsWith("http") ? "_blank" : undefined}
                  rel={
                    link.href.startsWith("http")
                      ? "noreferrer noopener"
                      : undefined
                  }
                  className="group flex items-center justify-between gap-4 border-b border-line py-4 transition-colors hover:text-accent"
                >
                  <span className="flex items-center gap-3">
                    <LinkIcon label={link.label} />
                    <span className="text-sm font-medium">{link.label}</span>
                    <span className="font-mono text-[0.6875rem] text-muted-foreground">
                      {link.handle}
                    </span>
                  </span>
                  <ArrowUpRight
                    className="size-4 text-muted-foreground transition-transform duration-300 ease-out group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent"
                    aria-hidden
                  />
                </a>
              </li>
            ))}
          </ul>

          <p className="mt-6 text-xs leading-relaxed text-muted-foreground">
            I reply to every message that includes a real problem to solve — a
            role, a system, or a specific technical question.
          </p>
        </div>
      </div>
    </Section>
  );
}
