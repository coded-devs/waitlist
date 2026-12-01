import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/motion/reveal";
import { BrandIllustration } from "@/components/ui/brand-illustration";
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
          <BrandIllustration
            src="/illustrations/banner2.webp?v=20261201"
            alt="Twizrr feed and discovery banner."
            width={2400}
            height={800}
            unoptimized
            className="bg-berry aspect-[3/1] max-w-4xl rounded-2xl"
            imageClassName="h-full object-cover"
          />
        </Reveal>
      </Container>
    </section>
  );
}
