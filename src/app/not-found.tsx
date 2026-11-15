import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { GlassLink } from "@/components/ui/glass-button";
import { Container } from "@/components/ui/layout";

export default function NotFound() {
  return (
    <>
      <SiteHeader />
      <main id="main" className="flex flex-1 items-center">
        <Container className="py-24 sm:py-32">
          <p className="data text-accent">404</p>
          <h1 className="mt-4 max-w-[22ch] text-[clamp(2rem,5vw,3.25rem)] font-semibold leading-[1.05] tracking-[-0.035em]">
            This route has no handler.
          </h1>
          <p className="measure mt-5 text-base leading-relaxed text-muted-foreground">
            The page you asked for does not exist. The case studies and the rest
            of the profile are one request away.
          </p>
          <div className="mt-8">
            <GlassLink href="/" variant="primary" size="lg">
              Back to the profile
            </GlassLink>
          </div>
        </Container>
      </main>
      <SiteFooter />
    </>
  );
}
