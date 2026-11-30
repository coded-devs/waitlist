import { Plus } from "lucide-react";

import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { faqs } from "@/content/waitlist";

export function FAQ() {
  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="bg-bianca scroll-mt-24 pt-8 pb-20 sm:pb-28"
    >
      <Container>
        <div className="mx-auto max-w-3xl">
          <SectionHeading
            id="faq-heading"
            eyebrow="Good to know"
            title="Frequently asked questions."
            align="center"
          />

          <div className="border-mocha/20 mt-12 border-t">
            {faqs.map((faq) => (
              <details key={faq.question} className="group border-mocha/20 border-b">
                <summary className="text-espresso flex min-h-16 cursor-pointer list-none items-center justify-between gap-5 py-5 font-medium [&::-webkit-details-marker]:hidden">
                  <span>{faq.question}</span>

                  <Plus
                    className="text-mocha size-5 shrink-0 transition-transform duration-200 group-open:rotate-45 motion-reduce:transition-none"
                    aria-hidden="true"
                  />
                </summary>

                <p className="text-muted max-w-2xl pr-8 pb-6 leading-relaxed">{faq.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
