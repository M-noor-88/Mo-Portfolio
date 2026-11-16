import Link from "next/link";
import { Container } from "@/components/ui/layout";
import { GitHubIcon, LinkedInIcon } from "@/components/ui/brand-icons";
import { getProfile } from "@/lib/content";

const navItems = [
  { href: "/#brief", label: "Brief" },
  { href: "/#experience", label: "Experience" },
  { href: "/#education", label: "Education" },
  { href: "/#projects", label: "Projects" },
  { href: "/#skills", label: "Skills" },
  { href: "/#contact", label: "Contact" },
];

function SocialIcon({ label }: { label: string }) {
  const className = "size-4";
  if (label.toLowerCase() === "github") return <GitHubIcon className={className} />;
  if (label.toLowerCase() === "linkedin") return <LinkedInIcon className={className} />;
  return null;
}

export async function SiteFooter() {
  "use cache";

  const profile = getProfile();
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-line py-12">
      <Container>
        <div className="grid gap-10 sm:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <p className="font-display text-lg font-semibold tracking-[-0.02em]">
              {profile.name}
            </p>
            <p className="mt-1.5 text-sm text-muted-foreground">
              {profile.role} · {profile.discipline}
            </p>
            <p className="mt-4 text-sm text-muted-foreground">{profile.location}</p>
          </div>

          <nav aria-label="Footer" className="flex flex-col gap-2.5">
            <p className="data mb-1 text-muted-foreground">Sections</p>
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="w-fit text-sm text-foreground/75 transition-colors hover:text-accent"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="flex flex-col gap-2.5">
            <p className="data mb-1 text-muted-foreground">Elsewhere</p>
            {profile.links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                target={link.href.startsWith("http") ? "_blank" : undefined}
                rel={link.href.startsWith("http") ? "noreferrer noopener" : undefined}
                className="group flex w-fit items-center gap-2 text-sm text-foreground/75 transition-colors hover:text-accent"
              >
                <SocialIcon label={link.label} />
                {link.label}
              </a>
            ))}
          </div>
        </div>

        <div className="mt-12 flex flex-col justify-between gap-3 border-t border-line pt-6 sm:flex-row sm:items-center">
          <p className="data text-muted-foreground">
            © {year} {profile.name}
          </p>
          <p className="data text-muted-foreground">
            Next.js · TypeScript 
          </p>
        </div>
      </Container>
    </footer>
  );
}
