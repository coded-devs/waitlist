import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/motion/reveal";
import { Stagger, StaggerItem } from "@/components/motion/stagger";

const principles = [
  {
    number: "01",
    title: "Better discovery",
    description: "Find relevant content, interesting creators and conversations worth your attention.",
  },
  {
    number: "02",
    title: "More ways to earn",
    description:
      "Grow your presence and explore opportunities to earn through collaborations with brands and businesses.",
  },
  {
    number: "03",
    title: "Discover and shop",
    description: "Explore products, connect with businesses and shop securely without leaving Twizrr.",
  },
];

export function WhyTwizrr() {
  return (
    <section
      id="why-twizrr"
      aria-labelledby="why-heading"
      className="bg-saffron text-espresso relative isolate scroll-mt-24 overflow-hidden py-20 sm:py-28"
    >
      <Container>
        <Reveal>
          <div className="grid items-center gap-8 lg:grid-cols-2 lg:gap-16">
            <div>
              <p className="mb-5 text-sm font-medium tracking-widest uppercase">Why Twizrr?</p>

              <h2
                id="why-heading"
                className="font-display text-[clamp(2.25rem,5vw,4.5rem)] leading-[1.1] font-bold tracking-tight"
              >
                More than a place to share content.
              </h2>
            </div>

            <p className="max-w-xl text-lg leading-relaxed sm:text-xl">
              On Twizrr, you can discover content that interests you, grow your audience, connect
              with customers and find new opportunities through the things you share.
            </p>
          </div>
        </Reveal>

        <Stagger className="mt-14 grid gap-8 md:grid-cols-3">
          {principles.map((principle) => (
            <StaggerItem key={principle.number} className="border-espresso/30 border-t pt-6">
              <span className="text-sm font-medium">{principle.number} /</span>

              <h3 className="font-display mt-4 text-2xl font-bold">{principle.title}</h3>

              <p className="text-espresso/85 mt-3 leading-relaxed">{principle.description}</p>
            </StaggerItem>
          ))}
        </Stagger>
      </Container>
    </section>
  );
}
