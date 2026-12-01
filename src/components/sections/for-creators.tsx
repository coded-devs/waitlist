import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/motion/reveal";
import { CreatorVisual } from "@/components/illustrations/creator-visual";
import { audienceContent } from "@/content/waitlist";

export function ForCreators() {
  return (
    <section
      id="creators"
      aria-labelledby="creators-heading"
      className="bg-espresso text-bianca scroll-mt-24 overflow-hidden py-20 sm:py-28"
    >
      <Container>
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <Reveal className="lg:order-2">
            <SectionHeading
              id="creators-heading"
              eyebrow="For creators"
              title={audienceContent.creators.title}
              description={audienceContent.creators.description}
              theme="dark"
            />

            <div className="mt-8 flex flex-wrap gap-3">
              {["Audience growth", "Brand partnerships", "Earn commissions"].map((item) => (
                <span
                  key={item}
                  className="border-saffron/30 text-saffron rounded-full border px-4 py-2 text-sm"
                >
                  {item}
                </span>
              ))}
            </div>

          </Reveal>

          <Reveal className="lg:order-1" direction="right" distance={20}>
            <CreatorVisual />
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
