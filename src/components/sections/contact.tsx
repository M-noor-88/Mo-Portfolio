import { CopyEmailButton } from "@/components/ui/copy-email";
import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/layout";
import { getProfile } from "@/lib/content";

export function Contact() {
  const profile = getProfile();

  return (
    <section id="contact" className="bg-accent py-16 sm:py-24">
      <Container>
        <h2 className="max-w-[20ch] text-4xl leading-[1.08] sm:text-5xl">
          Hiring, or planning a system like these?
        </h2>
        <p className="mt-5 max-w-[50ch] text-lg leading-relaxed">
          Tell me about the role or the problem. Email is the quickest way to
          reach me.
        </p>

        <div className="mt-8 flex flex-wrap gap-3">
          <ButtonLink href={`mailto:${profile.email}`}>{profile.email}</ButtonLink>
          <CopyEmailButton email={profile.email} />
        </div>

        <ul className="mt-8 flex flex-wrap gap-x-8 gap-y-2 text-lg font-medium">
          <li>
            <a
              href={`tel:${profile.phone.replace(/\s/g, "")}`}
              className="inline-block py-1.5 underline decoration-1 underline-offset-[5px] hover:decoration-2"
            >
              {profile.phone}
            </a>
          </li>
          {profile.links.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                target="_blank"
                rel="noreferrer noopener"
                className="inline-block py-1.5 underline decoration-1 underline-offset-[5px] hover:decoration-2"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
