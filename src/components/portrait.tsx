import { existsSync } from "node:fs";
import path from "node:path";
import Image from "next/image";
import { getProfile } from "@/lib/content";

const candidates = [
  { file: "portrait.jpg", src: "/portrait.jpg" },
  { file: "portrait.jpeg", src: "/portrait.jpeg" },
  { file: "portrait.png", src: "/portrait.png" },
  { file: "portrait.webp", src: "/portrait.webp" },
];

/** Picks up a portrait dropped into `public/` without a code change. */
function findPortrait() {
  return candidates.find((candidate) =>
    existsSync(path.join(process.cwd(), "public", candidate.file)),
  );
}

/**
 * Portrait slot. Drop `portrait.jpg` (or .png/.webp) into `public/` and it
 * replaces the monogram placeholder automatically.
 */
export function Portrait() {
  const profile = getProfile();
  const portrait = findPortrait();

  return (
    <figure className="relative w-full max-w-[22rem] sm:max-w-[26rem] lg:max-w-none">
      <div
        aria-hidden
        className="absolute inset-x-0 -top-8 bottom-10 rounded-full bg-[radial-gradient(closest-side,rgb(240_180_106/16%),transparent)] blur-2xl"
      />
      <div className="relative overflow-hidden rounded-2xl bg-surface ring-1 ring-white/10">
        <div className="relative aspect-4/5">
          {portrait ? (
            <Image
              src={portrait.src}
              alt={`${profile.name}, ${profile.role}`}
              fill
              priority
              sizes="(min-width: 1024px) 30rem, 100vw"
              className="object-cover object-center"
            />
          ) : (
            <div className="absolute inset-0 flex items-center justify-center bg-[linear-gradient(160deg,#161c23,#0c1014_60%)]">
              <span
                aria-hidden
                className="font-display text-[clamp(5rem,14vw,8rem)] font-semibold leading-none tracking-[-0.05em] text-white/[0.1]"
              >
                {profile.initials}
              </span>
              <span className="sr-only">
                Portrait placeholder — add an image at public/portrait.jpg
              </span>
            </div>
          )}

          <div
            aria-hidden
            className="absolute inset-0 bg-[linear-gradient(to_top,rgb(10_12_15/92%),rgb(10_12_15/10%)_45%,transparent)]"
          />

          <figcaption className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-4 sm:p-5">
            <div>
              <p className="data text-accent">Based in</p>
              <p className="mt-1 text-sm text-foreground/90">{profile.location}</p>
            </div>
            <p className="data max-w-[11ch] text-right text-muted-foreground">
              {profile.initials} / {profile.role}
            </p>
          </figcaption>
        </div>
      </div>
    </figure>
  );
}
