import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { TallyEmbed } from "../integrations/tally-embed";
import { siteConfig } from "@/config/site";

export function Waitlist() {
  return (
    <section
      id={siteConfig.waitlist.sectionId}
      aria-labelledby="waitlist-heading"
      className="bg-bianca scroll-mt-[6.5rem] pt-0 pb-20 sm:pt-0 sm:pb-28"
    >
      <Container>
        <SectionHeading
          id="waitlist-heading"
          title="Join the waitlist."
          description="Tell us a little about yourself and what you would like to experience on Twizrr."
          align="center"
          className="mt-5"
        />

        <div className="border-mocha/15 mx-auto mt-12 max-w-2xl rounded-3xl border bg-white p-4 sm:p-8">
          <TallyEmbed />
        </div>

        <p className="text-muted mx-auto mt-6 max-w-lg text-center text-sm leading-relaxed">
          We&apos;ll notify you by email when the beta is ready.
        </p>
      </Container>
    </section>
  );
}
