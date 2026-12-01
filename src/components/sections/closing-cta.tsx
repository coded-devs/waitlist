import Image from "next/image";

import { Container } from "@/components/ui/container";
import { WaitlistButton } from "@/components/ui/waitlist-button";
import { Reveal } from "@/components/motion/reveal";
import { closingContent } from "@/content/waitlist";
import { siteConfig } from "@/config/site";

export function ClosingCTA() {
  return (
    <section
      aria-labelledby="closing-heading"
      className="bg-saffron text-espresso relative isolate overflow-hidden py-20 sm:py-28 lg:py-32"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -right-24 -z-10 rotate-12 opacity-[0.08] sm:right-0"
      >
        <Image
          src={siteConfig.brand.mark}
          alt=""
          width={600}
          height={182}
          className="h-auto w-[400px] sm:w-[600px]"
        />
      </div>

      <Container>
        <Reveal>
          <div className="mx-auto flex max-w-4xl flex-col items-center gap-6 text-center">
            <p className="text-sm font-medium tracking-widest uppercase">
              The beginning of something new
            </p>

            <h2
              id="closing-heading"
              className="font-display text-[clamp(2.25rem,5.5vw,4.5rem)] leading-[1.1] font-bold tracking-tight text-balance"
            >
              {closingContent.title}
            </h2>

            <p className="text-espresso/85 max-w-xl text-lg leading-relaxed">
              {closingContent.description}
            </p>

            <WaitlistButton className="mt-2" />

            <p className="text-sm">Everyone is welcome to join the waitlist.</p>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
