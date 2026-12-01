import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { IntroductionVisual } from "@/components/illustrations/introduction-visual";
import { Reveal } from "@/components/motion/reveal";
import { Stagger, StaggerItem } from "@/components/motion/stagger";
import { introductionContent } from "@/content/waitlist";

const concepts = [
  {
    title: "Connect.",
    description: "Share what matters to you, meet people with similar interests and join conversations.",
  },
  {
    title: "Discover.",
    description: "Explore relevant content, interesting creators, products and new ideas.",
  },
  {
    title: "Earn.",
    description: "Turn your creativity into income through opportunities to work with brands and businesses.",
  },
  {
    title: "Grow.",
    description: "Showcase your products, reach more customers and turn attention into sales.",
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

        <Stagger className="mx-auto mt-12 grid max-w-5xl gap-8 sm:grid-cols-2 lg:grid-cols-4">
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
