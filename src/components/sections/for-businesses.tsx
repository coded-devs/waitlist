import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/motion/reveal";
import { BusinessVisual } from "@/components/illustrations/business-visual";
import { audienceContent } from "@/content/waitlist";

export function ForBusinesses() {
  return (
    <section
      id="businesses"
      aria-labelledby="businesses-heading"
      className="bg-bianca scroll-mt-24 overflow-hidden py-20 sm:py-28"
    >
      <Container>
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <Reveal>
            <SectionHeading
              id="businesses-heading"
              eyebrow="For businesses"
              title={audienceContent.businesses.title}
              description={audienceContent.businesses.description}
            />

            <div className="mt-8 flex flex-wrap gap-3">
              {["Product discovery", "Creator partnerships", "Direct sales"].map((item) => (
                <span
                  key={item}
                  className="border-mocha/20 text-espresso rounded-full border px-4 py-2 text-sm"
                >
                  {item}
                </span>
              ))}
            </div>

          </Reveal>

          <Reveal direction="left" distance={20}>
            <BusinessVisual />
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
