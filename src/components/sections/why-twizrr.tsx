import { Compass, Handshake, ShoppingBag } from "lucide-react";

import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/motion/reveal";

const principles = [
  {
    title: "A feed you own.",
    description:
      "Discover content and conversations that interest you, while creators and businesses reach people who care about what they share.",
    icon: Compass,
  },
  {
    title: "Turn creativity into opportunities.",
    description:
      "Grow your audience, work with brands and businesses, and find ways to earn from your creativity, even without a massive following.",
    icon: Handshake,
  },
  {
    title: "Discover it. Shop it.",
    description:
      "Find products while scrolling and shop safely without leaving Twizrr. For Businesses; showcase your products, reach more customers, get orders and manage everything in one place.",
    icon: ShoppingBag,
  },
];

export function WhyTwizrr() {
  return (
    <section
      id="why-twizrr"
      aria-labelledby="why-heading"
      className="bg-saffron text-espresso relative isolate scroll-mt-24 overflow-visible py-20 sm:py-28"
    >
      <Container>
        <div className="why-twizrr-layout">
          <div className="why-twizrr-intro-column lg:self-stretch">
            <Reveal className="why-twizrr-intro">
              <p className="mb-5 text-sm font-medium tracking-widest uppercase">Why Twizrr?</p>

              <h2
                id="why-heading"
                className="font-display text-[clamp(2.25rem,5vw,4.5rem)] leading-[1.1] font-bold tracking-tight"
              >
                More than a place to share content.
              </h2>
              <p className="mt-6 max-w-xl text-lg leading-relaxed sm:text-xl">
                On Twizrr, you can discover content that interests you, grow your audience, connect
                with customers and find new opportunities through the things you share.
              </p>
            </Reveal>
          </div>

          <div className="why-twizrr-benefits">
            {principles.map((principle) => (
              <article key={principle.title} className="why-twizrr-benefit">
                <div className="why-twizrr-benefit-heading">
                  <principle.icon className="size-6 shrink-0" aria-hidden="true" />
                  <h3 className="font-display text-2xl font-bold text-balance">
                    {principle.title}
                  </h3>
                </div>

                <p className="why-twizrr-benefit-description">{principle.description}</p>
              </article>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
