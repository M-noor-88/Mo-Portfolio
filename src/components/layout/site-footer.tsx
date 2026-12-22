import { Container } from "@/components/ui/layout";
import { getProfile } from "@/lib/content";

export async function SiteFooter() {
  "use cache";

  const profile = getProfile();

  return (
    <footer className="border-t border-line py-8 text-[0.9375rem] text-muted-foreground">
      <Container className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <p>
          © {new Date().getFullYear()} {profile.name}
        </p>
        <ul className="flex gap-6">
          {profile.links.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                target="_blank"
                rel="noreferrer noopener"
                className="inline-block py-2 transition-colors hover:text-foreground"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </Container>
    </footer>
  );
}
