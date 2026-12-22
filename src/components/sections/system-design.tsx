import Link from "next/link";
import { Container } from "@/components/ui/layout";
import { getDesignTopics } from "@/lib/content";

const linkClasses =
  "inline-block py-1 font-medium underline decoration-accent decoration-2 underline-offset-[5px] transition-colors hover:decoration-foreground";

export function SystemDesign() {
  return (
    <section id="system-design" className="bg-surface py-16 sm:py-24">
      <Container>
        <h2 className="text-4xl sm:text-5xl">System design</h2>
        <p className="mt-4 max-w-[58ch] text-lg leading-relaxed text-muted-foreground">
          Problems I have had to design for, and the project where you can check
          each answer.
        </p>

        <dl className="mt-10 border-b border-line-strong/40 sm:mt-12">
          {getDesignTopics().map((topic) => (
            <div
              key={topic.title}
              className="grid gap-x-10 gap-y-2 border-t border-line-strong/40 py-6 lg:grid-cols-[17rem_1fr_16rem]"
            >
              <dt className="font-display text-xl leading-snug font-semibold tracking-[-0.02em]">
                {topic.title}
              </dt>
              <dd className="max-w-[60ch] leading-relaxed">{topic.detail}</dd>
              <dd>
                {topic.href.startsWith("/") ? (
                  <Link href={topic.href} className={linkClasses}>
                    {topic.source}
                  </Link>
                ) : (
                  <a
                    href={topic.href}
                    target="_blank"
                    rel="noreferrer noopener"
                    className={linkClasses}
                  >
                    {topic.source}
                  </a>
                )}
              </dd>
            </div>
          ))}
        </dl>
      </Container>
    </section>
  );
}
