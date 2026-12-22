import Link from "next/link";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

const variants = {
  primary: "bg-foreground text-background hover:bg-[#2b3860]",
  secondary:
    "border border-line-strong text-foreground hover:border-foreground hover:bg-surface",
};

export function buttonClasses(variant: keyof typeof variants = "primary") {
  return cn(
    "inline-flex min-h-12 items-center justify-center gap-2.5 rounded-lg px-5 text-base font-medium transition-colors active:translate-y-px",
    variants[variant],
  );
}

export function ButtonLink({
  href,
  variant,
  children,
}: {
  href: string;
  variant?: keyof typeof variants;
  children: ReactNode;
}) {
  if (href.startsWith("/") && !href.endsWith(".pdf")) {
    return (
      <Link href={href} className={buttonClasses(variant)}>
        {children}
      </Link>
    );
  }

  const isWeb = !href.startsWith("mailto:");
  return (
    <a
      href={href}
      className={buttonClasses(variant)}
      target={isWeb ? "_blank" : undefined}
      rel={isWeb ? "noreferrer noopener" : undefined}
    >
      {children}
    </a>
  );
}
