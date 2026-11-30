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
              {["Brand storytelling", "Social engagement", "Community"].map((item) => (
                <span
                  key={item}
                  className="border-mocha/20 text-espresso rounded-full border px-4 py-2 text-sm"
                >
                  {item}
                </span>
              ))}
            </div>

            <p className="border-saffron text-mocha mt-8 border-l-2 pl-4 text-sm leading-relaxed">
              The initial beta focuses on social experiences. Dedicated business and commerce
              features will come later.
            </p>
          </Reveal>

          <Reveal direction="left" distance={20}>
            <BusinessVisual />
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
