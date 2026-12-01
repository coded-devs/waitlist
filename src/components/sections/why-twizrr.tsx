import { Compass, Handshake, ShoppingBag } from "lucide-react";

import styles from "./why-twizrr.module.css";
import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/motion/reveal";
import { Stagger, StaggerItem } from "@/components/motion/stagger";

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
      className="bg-saffron text-espresso relative isolate scroll-mt-24 overflow-visible py-20 sm:py-28 md:overflow-hidden"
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

        <Stagger className={`mt-14 grid gap-8 md:grid-cols-3 ${styles.benefits}`}>
          {principles.map((principle) => (
            <StaggerItem
              key={principle.title}
              className={`border-espresso/30 border-t pt-6 ${styles.benefit}`}
            >
              <principle.icon className="size-6" aria-hidden="true" />

              <h3 className="font-display mt-4 text-2xl font-bold text-balance">
                {principle.title}
              </h3>

              <p className="text-espresso/85 mt-3 leading-relaxed">{principle.description}</p>
            </StaggerItem>
          ))}
        </Stagger>
      </Container>
    </section>
  );
}
