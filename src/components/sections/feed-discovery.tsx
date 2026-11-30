import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/motion/reveal";
import { Stagger, StaggerItem } from "@/components/motion/stagger";
import { discoveryContent } from "@/content/waitlist";

export function FeedDiscovery() {
  return (
    <section
      id="discovery"
      aria-labelledby="discovery-heading"
      className="bg-espresso text-bianca scroll-mt-24 overflow-hidden py-20 sm:py-28"
    >
      <Container>
        <Reveal>
          <SectionHeading
            id="discovery-heading"
            eyebrow={discoveryContent.eyebrow}
            title={discoveryContent.title}
            description={discoveryContent.description}
            align="center"
            theme="dark"
          />
        </Reveal>

        {/* Original discovery illustration pending extraction. */}

        <Stagger className="mx-auto mt-12 grid max-w-5xl gap-8 md:grid-cols-3">
          {discoveryContent.highlights.map((highlight) => (
            <StaggerItem key={highlight.title} className="border-bianca/20 border-t pt-6">
              <h3 className="font-display text-saffron text-xl font-bold">{highlight.title}</h3>

              <p className="text-bianca/75 mt-3 leading-relaxed">{highlight.description}</p>
            </StaggerItem>
          ))}
        </Stagger>
      </Container>
    </section>
  );
}
