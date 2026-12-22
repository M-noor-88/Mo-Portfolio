import Image from "next/image";
import { ButtonLink } from "@/components/ui/button";
import { getProfile } from "@/lib/content";
import portrait from "../../../public/portrait.jpg";

export function Hero() {
  const profile = getProfile();

  return (
    <section className="grid lg:min-h-[min(42rem,calc(100svh-4rem))] lg:grid-cols-[1fr_38vw]">
      <div className="flex flex-col justify-center px-5 py-12 sm:px-8 sm:py-16 lg:py-14 lg:pr-14 lg:pl-[max(2rem,calc((100vw-76rem)/2+2rem))]">
        <h1 className="text-[clamp(2.6rem,6vw,4.75rem)] leading-[1] tracking-[-0.035em]">
          {profile.name}
        </h1>
        <p className="mt-4 text-xl font-medium text-accent-ink">{profile.role}</p>
        <p className="mt-5 max-w-[30ch] text-[1.375rem] leading-snug font-medium text-balance sm:text-[1.625rem]">
          {profile.intro}
        </p>
        <p className="mt-5 max-w-[52ch] text-lg leading-relaxed text-muted-foreground">
          {profile.summary}
        </p>

        <div className="mt-8 flex flex-wrap gap-3">
          <ButtonLink href="/#projects">See the projects</ButtonLink>
          <ButtonLink href={`mailto:${profile.email}`} variant="secondary">
            Email me
          </ButtonLink>
          {profile.resumeUrl ? (
            <ButtonLink href={profile.resumeUrl} variant="secondary">
              Download CV
            </ButtonLink>
          ) : null}
        </div>

        <p className="mt-8 leading-relaxed">
          <span className="font-medium">{profile.availability}.</span>{" "}
          <span className="text-muted-foreground">
            {profile.location}. {profile.workMode}.
          </span>
        </p>
      </div>

      <div className="portrait-reveal relative aspect-[5/4] bg-accent sm:aspect-[16/10] lg:aspect-auto">
        <Image
          src={portrait}
          alt={`Portrait of ${profile.name}`}
          fill
          preload
          sizes="(min-width: 1024px) 38vw, 100vw"
          className="object-cover object-[50%_18%] lg:object-[50%_35%]"
        />
      </div>
    </section>
  );
}
