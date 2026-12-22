import Link from "next/link";
import { Container } from "@/components/ui/layout";
import { getProfile } from "@/lib/content";

const navItems = [
  { href: "/#projects", label: "Projects" },
  { href: "/#experience", label: "Experience" },
  { href: "/#skills", label: "Skills" },
  { href: "/#contact", label: "Contact" },
];

export function SiteHeader() {
  return (
    <header className="z-40 border-b border-line bg-background md:sticky md:top-0">
      <Container className="flex flex-col gap-x-8 pt-3 md:h-16 md:flex-row md:items-center md:justify-between md:pt-0">
        <Link href="/" className="font-display text-lg font-semibold tracking-[-0.02em]">
          {getProfile().name}
        </Link>
        <nav aria-label="Main" className="-mx-2 flex">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="px-2 py-3 text-[0.9375rem] text-muted-foreground transition-colors hover:text-foreground sm:px-3"
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </Container>
    </header>
  );
}
