import Link from "next/link";
import type { ButtonHTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/utils";
import { LiquidGlass } from "@/components/ui/liquid-glass";

type Variant = "primary" | "secondary" | "quiet";
type Size = "sm" | "md" | "lg";

type GlassButtonOptions = {
  variant?: Variant;
  size?: Size;
  className?: string;
  children: ReactNode;
};

const sizeClasses: Record<Size, string> = {
  sm: "h-9 px-4 text-[0.8125rem]",
  md: "h-11 px-5 text-sm",
  lg: "h-12 px-6 text-[0.9375rem]",
};

const variantClasses: Record<Variant, string> = {
  primary: "text-accent-strong",
  secondary: "text-foreground",
  quiet: "text-muted-foreground group-hover/glass:text-foreground",
};

const tintFor: Record<Variant, number> = {
  primary: 0.2,
  secondary: 0.08,
  quiet: 0.04,
};

/**
 * Shared skin for every button on the site: a liquid-glass pill with one
 * specular rim, sized by a single scale. Render it inside a link or button;
 * focus rings and hit areas belong to that element, not to the glass.
 */
function GlassSurface({
  variant = "secondary",
  size = "md",
  className,
  children,
}: GlassButtonOptions) {
  return (
    <LiquidGlass
      radius={999}
      tint={tintFor[variant]}
      bevelDepth={9}
      scale={24}
      aberration={2}
      frost={0.3}
      className={cn(
        "transition-colors duration-300",
        variant === "primary" ? "ring-1 ring-accent/35" : "ring-1 ring-white/12",
        "group-hover/glass:ring-white/25",
        className,
      )}
      contentClassName={cn(
        "relative z-10 flex items-center justify-center gap-2 whitespace-nowrap font-medium",
        sizeClasses[size],
        variantClasses[variant],
      )}
    >
      {children}
    </LiquidGlass>
  );
}

const focusClasses =
  "group/glass inline-flex rounded-full outline-none transition-transform duration-300 ease-out active:translate-y-px focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-accent/70";

type GlassLinkProps = GlassButtonOptions & {
  href: string;
  /** Opens in a new tab with the right rel attributes. */
  external?: boolean;
  ariaLabel?: string;
};

export function GlassLink({
  href,
  external,
  ariaLabel,
  variant,
  size,
  className,
  children,
}: GlassLinkProps) {
  const content = (
    <GlassSurface variant={variant} size={size} className={className}>
      {children}
    </GlassSurface>
  );

  if (external || href.startsWith("http") || href.startsWith("mailto:")) {
    return (
      <a
        href={href}
        aria-label={ariaLabel}
        className={focusClasses}
        target={href.startsWith("http") ? "_blank" : undefined}
        rel={href.startsWith("http") ? "noreferrer noopener" : undefined}
      >
        {content}
      </a>
    );
  }

  return (
    <Link href={href} aria-label={ariaLabel} className={focusClasses}>
      {content}
    </Link>
  );
}

type GlassButtonProps = GlassButtonOptions &
  Omit<ButtonHTMLAttributes<HTMLButtonElement>, "className" | "children">;

export function GlassButton({
  variant,
  size,
  className,
  children,
  type = "button",
  ...rest
}: GlassButtonProps) {
  return (
    <button type={type} className={cn(focusClasses, "disabled:opacity-50")} {...rest}>
      <GlassSurface variant={variant} size={size} className={className}>
        {children}
      </GlassSurface>
    </button>
  );
}
