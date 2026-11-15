import type { ArchitectureLayer } from "@/types/content";

/**
 * Top-down architecture read: each layer names its responsibility and the
 * concrete pieces that live there.
 */
export function ArchitectureLayers({ layers }: { layers: ArchitectureLayer[] }) {
  return (
    <ol className="mt-7">
      {layers.map((layer, index) => (
        <li
          key={layer.name}
          className="relative border-l border-line pb-8 pl-6 last:pb-0"
        >
          <span
            aria-hidden
            className="absolute -left-[3px] top-1.5 size-[5px] rounded-full bg-accent"
          />
          <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
            <h3 className="font-display text-base font-medium tracking-[-0.01em]">
              {layer.name}
            </h3>
            <span className="font-mono text-[0.6875rem] tabular-nums text-muted-foreground">
              {String(index + 1).padStart(2, "0")}
            </span>
          </div>
          <p className="mt-1.5 max-w-[58ch] text-sm leading-relaxed text-muted-foreground">
            {layer.detail}
          </p>
          <ul className="mt-3 flex flex-wrap gap-1.5">
            {layer.items.map((item) => (
              <li
                key={item}
                className="rounded-md border border-line bg-surface/50 px-2 py-1 font-mono text-[0.6875rem] text-foreground/70"
              >
                {item}
              </li>
            ))}
          </ul>
        </li>
      ))}
    </ol>
  );
}
