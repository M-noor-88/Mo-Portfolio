import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

/** Shared horizontal rhythm. Every section uses the same measure. */
export function Container({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("mx-auto w-full max-w-[74rem] px-5 sm:px-8", className)}>
      {children}
    </div>
  );
}

export function Section({
  id,
  children,
  className,
  bordered = true,
}: {
  id?: string;
  children: ReactNode;
  className?: string;
  bordered?: boolean;
}) {
  return (
    <section
      id={id}
      className={cn(
        "py-20 sm:py-28",
        bordered && "border-t border-line",
        className,
      )}
    >
      <Container>{children}</Container>
    </section>
  );
}

/**
 * Section opening: heading left, context right, hairline underneath.
 * No eyebrow labels — the heading carries the weight.
 */
export function SectionHeading({
  title,
  description,
  action,
  id,
}: {
  title: string;
  description?: string;
  action?: ReactNode;
  id?: string;
}) {
  return (
    <div className="mb-10 flex flex-col gap-6 sm:mb-14 sm:flex-row sm:items-end sm:justify-between">
      <h2
        id={id}
        className="text-[clamp(1.9rem,4vw,2.9rem)] font-semibold leading-[1.05] tracking-[-0.03em]"
      >
        {title}
      </h2>
      <div className="flex flex-col items-start gap-5 sm:max-w-[34ch] sm:items-end">
        {description ? (
          <p className="text-sm leading-relaxed text-muted-foreground sm:text-right">
            {description}
          </p>
        ) : null}
        {action}
      </div>
    </div>
  );
}
