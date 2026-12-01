import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { IntroductionVisual } from "@/components/illustrations/introduction-visual";
import { Reveal } from "@/components/motion/reveal";
import { ConceptCardTrack } from "@/components/sections/concept-card-track";
import { introductionContent } from "@/content/waitlist";

export function WhatIsTwizrr() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="bg-bianca scroll-mt-24 overflow-x-clip pt-20 pb-12 sm:pt-28 sm:pb-14"
    >
      <Container>
        <Reveal>
          <SectionHeading
            id="about-heading"
            eyebrow={introductionContent.eyebrow}
            title={introductionContent.title}
            description={introductionContent.description}
            align="center"
          />
        </Reveal>

        <ConceptCardTrack>
          <Reveal>
            <IntroductionVisual />
          </Reveal>
        </ConceptCardTrack>
      </Container>
    </section>
  );
}
