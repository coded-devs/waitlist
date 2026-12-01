import { ArrowUpRight, MessageCircle } from "lucide-react";

import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/motion/reveal";
import { BrandIllustration } from "@/components/ui/brand-illustration";
import { socialConfig } from "@/config/socials";

export function Community() {
  return (
    <section
      id="community"
      aria-labelledby="community-heading"
      className="bg-berry text-bianca scroll-mt-24 overflow-hidden pt-8 pb-20 sm:pb-28"
    >
      <Container>
        <div className="border-bianca/20 grid items-center gap-10 rounded-3xl border p-6 sm:p-10 lg:grid-cols-[1fr_auto] lg:gap-20 lg:p-14">
          <Reveal>
            <SectionHeading
              id="community-heading"
              eyebrow="The Twizrr community"
              title="Be part of our journey."
              description="Stay updated, meet other members and join the conversation in the Twizrr community."
              theme="dark"
            />

            <a
              href={socialConfig.community.href}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-saffron text-espresso hover:bg-saffron/85 mt-8 inline-flex min-h-12 items-center justify-center gap-3 rounded-full px-6 py-3 font-medium transition-colors motion-reduce:transition-none"
            >
              <MessageCircle className="size-5" aria-hidden="true" />
              Join the community
              <ArrowUpRight className="size-4" aria-hidden="true" />
            </a>
          </Reveal>

          <Reveal direction="left">
            <div className="bg-saffron mx-auto hidden w-full max-w-64 rounded-3xl p-5 sm:block">
              <div className="overflow-hidden rounded-2xl">
                <BrandIllustration
                  src={socialConfig.community.qrCode}
                  alt="Scan this QR code to join the Twizrr WhatsApp community."
                  width={586}
                  height={586}
                  sizes="216px"
                  unoptimized
                  className="bg-berry aspect-square"
                  imageClassName="h-full w-full object-cover"
                />
              </div>

              <p className="text-espresso mt-4 text-center text-sm font-medium">Scan to join</p>
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
