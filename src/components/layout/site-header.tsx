import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { GlassLink } from "@/components/ui/glass-button";
import { Container } from "@/components/ui/layout";
import { LiquidGlass } from "@/components/ui/liquid-glass";
import { getProfile } from "@/lib/content";

const navItems = [
  { href: "/#brief", label: "Brief" },
  { href: "/#experience", label: "Experience" },
  { href: "/#education", label: "Education" },
  { href: "/#projects", label: "Projects" },
  { href: "/#skills", label: "Skills" },
];

export function SiteHeader() {
  const profile = getProfile();

  return (
    <header className="sticky top-0 z-50 pt-3 sm:pt-4">
      <Container>
        <LiquidGlass
          radius={999}
          tint={0.05}
          bevelDepth={10}
          scale={22}
          aberration={2}
          frost={0.35}
          className="ring-1 ring-white/10"
          contentClassName="flex h-14 min-w-0 items-center justify-between gap-3 pl-4 pr-2 sm:pl-5"
        >
          <Link
            href="/"
            className="group/logo flex min-w-0 items-center gap-3 rounded-full text-sm"
          >
            <span className="font-display text-[0.95rem] font-semibold tracking-[-0.02em]">
              {profile.name}
            </span>
            <span className="hidden h-3 w-px bg-line-strong sm:block" />
            <span className="data hidden text-muted-foreground transition-colors group-hover/logo:text-accent sm:block">
              {profile.role}
            </span>
          </Link>

          <div className="flex shrink-0 items-center gap-1">
            <nav aria-label="Sections" className="hidden items-center md:flex">
              {navItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="rounded-full px-3 py-2 text-[0.8125rem] text-muted-foreground transition-colors hover:text-foreground"
                >
                  {item.label}
                </Link>
              ))}
            </nav>
            <span className="mx-1 hidden h-5 w-px bg-line md:block" />
            <GlassLink
              href="/#contact"
              variant="primary"
              size="sm"
              className="pl-4 pr-3.5"
            >
              <span className="hidden sm:inline">Get in touch</span>
              <span className="sm:hidden">Contact</span>
              <ArrowUpRight className="size-3.5" aria-hidden />
            </GlassLink>
          </div>
        </LiquidGlass>
      </Container>
    </header>
  );
}
