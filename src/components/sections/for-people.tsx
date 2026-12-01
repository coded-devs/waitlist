import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/motion/reveal";
import { PeopleVisual } from "@/components/illustrations/people-visual";
import { audienceContent } from "@/content/waitlist";

export function ForPeople() {
  return (
    <section
      id="audience"
      aria-labelledby="people-heading"
      className="bg-bianca scroll-mt-24 overflow-hidden py-20 sm:py-28"
    >
      <Container>
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <Reveal>
            <SectionHeading
              id="people-heading"
              eyebrow="For people"
              title={audienceContent.people.title}
              description={audienceContent.people.description}
            />

            <div className="mt-8 flex flex-wrap gap-3">
              {["Discover content", "Conversations", "Shop securely"].map((item) => (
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
            <PeopleVisual />
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
