import { ArrowRight, Mail } from "lucide-react";
import { Portrait } from "@/components/portrait";
import { RequestTrace } from "@/components/request-trace";
import { GlassLink } from "@/components/ui/glass-button";
import { Container } from "@/components/ui/layout";
import { getProfile } from "@/lib/content";

export function Hero() {
  const profile = getProfile();

  return (
    <section className="pb-16 pt-14 sm:pb-20 sm:pt-20">
      <Container>
        <div className="grid items-start gap-10 lg:grid-cols-[1.5fr_1fr] lg:gap-16">
          <div className="enter min-w-0">
            <h1 className="text-[clamp(2.75rem,7vw,4.75rem)] font-semibold leading-[0.94] tracking-[-0.04em]">
              {profile.name}
            </h1>

            <div className="mt-6 flex flex-col gap-2 sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-3">
              <span className="text-[0.9375rem] font-medium text-accent">
                {profile.role}
              </span>
              <span
                aria-hidden
                className="hidden h-3 w-px bg-line-strong sm:block"
              />
              <span className="font-mono text-[0.75rem] tracking-[0.02em] text-muted-foreground">
                {profile.discipline}
              </span>
            </div>

            <p className="measure mt-7 text-[1.0625rem] leading-[1.7] text-foreground/85 sm:text-lg">
              {profile.intro}
            </p>

            <div className="mt-8 flex flex-col items-stretch gap-3 sm:flex-row sm:flex-wrap sm:items-center">
              <GlassLink
                href="/#projects"
                variant="primary"
                size="lg"
                className="w-full sm:w-auto"
              >
                Read the case studies
                <ArrowRight className="size-4" aria-hidden />
              </GlassLink>
              <GlassLink
                href={`mailto:${profile.email}`}
                variant="secondary"
                size="lg"
                className="w-full sm:w-auto"
              >
                <Mail className="size-4" aria-hidden />
                Email me
              </GlassLink>
            </div>

            <div className="mt-10 flex flex-col gap-4 border-t border-line pt-5 sm:flex-row sm:items-center sm:justify-between">
              <p className="flex items-center gap-2.5 text-[0.8125rem] text-foreground/80">
                <span className="relative flex size-2">
                  <span className="absolute inset-0 animate-ping rounded-full bg-accent/60 motion-reduce:hidden" />
                  <span className="relative size-2 rounded-full bg-accent" />
                </span>
                {profile.availability}
              </p>
              <p className="data text-muted-foreground">{profile.experienceLabel}</p>
            </div>
          </div>

          <div className="enter-late min-w-0 lg:pt-2">
            <Portrait />
          </div>
        </div>

        <div className="enter-late mt-14 sm:mt-16">
          <RequestTrace trace={profile.trace} />
        </div>
      </Container>
    </section>
  );
}
