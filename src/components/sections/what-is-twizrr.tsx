import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { IntroductionVisual } from "@/components/illustrations/introduction-visual";
import { Reveal } from "@/components/motion/reveal";
import { Stagger, StaggerItem } from "@/components/motion/stagger";
import { introductionContent } from "@/content/waitlist";

const concepts = [
  {
    title: "Connect.",
    description: "Meet people and build connections around shared interests.",
  },
  {
    title: "Share.",
    description: "Express yourself and share what matters to you.",
  },
  {
    title: "Discover.",
    description: "Explore new perspectives, creators and conversations.",
  },
];

export function WhatIsTwizrr() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="bg-bianca scroll-mt-24 overflow-hidden py-20 sm:py-28"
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

        <Reveal className="mt-10 sm:mt-14">
          <IntroductionVisual />
        </Reveal>

        <Stagger className="mx-auto mt-12 grid max-w-5xl gap-8 md:grid-cols-3">
          {concepts.map((concept) => (
            <StaggerItem key={concept.title} className="border-mocha/20 border-t pt-6">
              <h3 className="font-display text-espresso text-3xl font-bold">{concept.title}</h3>

              <p className="text-mocha mt-3 leading-relaxed">{concept.description}</p>
            </StaggerItem>
          ))}
        </Stagger>
      </Container>
    </section>
  );
}
