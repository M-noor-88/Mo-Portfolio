import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/layout";

export default function NotFound() {
  return (
    <>
      <SiteHeader />
      <main id="main" className="flex flex-1 items-center">
        <Container className="py-24 sm:py-32">
          <h1 className="text-4xl sm:text-5xl">Page not found</h1>
          <p className="mt-5 max-w-[50ch] text-lg text-muted-foreground">
            This address does not match any page here. The projects are all on
            the home page.
          </p>
          <div className="mt-8">
            <ButtonLink href="/#projects">See the projects</ButtonLink>
          </div>
        </Container>
      </main>
      <SiteFooter />
    </>
  );
}
