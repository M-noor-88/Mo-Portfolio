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
    <div className={cn("mx-auto w-full max-w-[76rem] px-5 sm:px-8", className)}>
      {children}
    </div>
  );
}

/** Section with its title in a left column and content on the right. */
export function SplitSection({
  id,
  title,
  aside,
  children,
}: {
  id: string;
  title: string;
  aside?: ReactNode;
  children: ReactNode;
}) {
  return (
    <section id={id}>
      <Container>
        <div className="grid gap-8 border-t border-line py-16 sm:py-20 lg:grid-cols-[17rem_1fr] lg:gap-16">
          <div>
            <h2 className="text-3xl">{title}</h2>
            {aside}
          </div>
          <div>{children}</div>
        </div>
      </Container>
    </section>
  );
}
