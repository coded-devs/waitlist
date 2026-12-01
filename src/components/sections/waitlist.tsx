import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { TallyEmbed } from "../integrations/tally-embed";
import { siteConfig } from "@/config/site";

export function Waitlist() {
  return (
    <section
      id={siteConfig.waitlist.sectionId}
      aria-labelledby="waitlist-heading"
      className="bg-bianca scroll-mt-24 py-20 sm:py-28"
    >
      <Container>
        <SectionHeading
          id="waitlist-heading"
          eyebrow="Early access"
          title="Join the Twizrr waitlist."
          description="Tell us a little about yourself and what you would like to experience on Twizrr."
          align="center"
        />

        <div className="border-mocha/15 mx-auto mt-12 max-w-2xl rounded-3xl border bg-white p-4 sm:p-8">
          <TallyEmbed />
        </div>

        <p className="text-muted mx-auto mt-6 max-w-lg text-center text-sm leading-relaxed">
          Joining the waitlist does not guarantee beta access. Selected participants will receive
          further information by email.
        </p>
      </Container>
    </section>
  );
}
