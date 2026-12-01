import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/motion/reveal";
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

        <Reveal className="mt-10 sm:mt-14">
          <div
            role="img"
            aria-label="Banner image placeholder for banner2.webp"
            data-image-src="/illustrations/banner2.webp"
            className="bg-bianca/10 mx-auto aspect-[1200/398] w-full max-w-4xl rounded-2xl"
          />
        </Reveal>
      </Container>
    </section>
  );
}
