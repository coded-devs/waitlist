import { ArrowDown } from "lucide-react";

import { Container } from "@/components/ui/container";
import { WaitlistButton } from "@/components/ui/waitlist-button";
import { HeroVisual } from "@/components/illustrations/hero-visual";
import { Stagger, StaggerItem } from "@/components/motion/stagger";
import { Reveal } from "@/components/motion/reveal";
import { heroContent } from "@/content/waitlist";

export function Hero() {
  return (
    <section
      aria-labelledby="hero-heading"
      className="bg-espresso text-bianca relative isolate overflow-hidden pt-12 pb-8 sm:pt-16 lg:pt-16"
    >
      <Container>
        <Stagger className="mx-auto flex max-w-6xl flex-col items-center gap-6 text-center lg:gap-5">
          <StaggerItem>
            <h1
              id="hero-heading"
              className="font-display mx-auto max-w-6xl text-[clamp(1.875rem,5.2vw,4.5rem)] leading-[1.08] font-bold tracking-tight text-balance"
            >
              {heroContent.headline}{" "}
              <span className="text-saffron">{heroContent.highlightedText}</span>
            </h1>
          </StaggerItem>

          <StaggerItem>
            <p className="text-bianca/80 mx-auto max-w-xl text-base leading-relaxed sm:text-lg">
              {heroContent.description}
            </p>
          </StaggerItem>

          <StaggerItem>
            <div className="flex flex-col items-center gap-3">
              <WaitlistButton />

              <p className="text-bianca/70 text-xs sm:text-sm">{heroContent.accessNote}</p>
            </div>
          </StaggerItem>
        </Stagger>

        <Reveal className="mt-6 sm:mt-8 lg:mt-6" distance={16}>
          <HeroVisual />
        </Reveal>

        <div className="flex justify-center">
          <a
            href="#about"
            aria-label="Scroll to learn more about Twizrr"
            className="text-bianca/70 hover:text-saffron inline-flex flex-col items-center gap-2 rounded-md px-4 py-3 text-sm transition-colors motion-reduce:transition-none"
          >
            <ArrowDown className="text-saffron size-5" aria-hidden="true" />
          </a>
        </div>
      </Container>
    </section>
  );
}
