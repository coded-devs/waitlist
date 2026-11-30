import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";
import { BrandLogo } from "@/components/ui/brand-logo";
import { SectionHeading } from "@/components/ui/section-heading";
import { WaitlistButton } from "@/components/ui/waitlist-button";
import { siteConfig } from "@/config/site";

const colours = [
  {
    name: "Saffron",
    hex: "#E8A020",
    className: "bg-saffron",
  },
  {
    name: "Espresso",
    hex: "#1C1208",
    className: "bg-espresso",
  },
  {
    name: "Berry",
    hex: "#C2185B",
    className: "bg-berry",
  },
  {
    name: "Bianca",
    hex: "#FBF7F2",
    className: "border border-mocha/20 bg-bianca",
  },
  {
    name: "Mocha",
    hex: "#6B5B4E",
    className: "bg-mocha",
  },
];

export default function Home() {
  return (
    <main>
      <section className="bg-background flex min-h-dvh items-center py-16">
        <Container>
          <div className="flex flex-col items-center gap-10 text-center">
            <BrandLogo priority linked={false} className="w-48" />

            <div className="space-y-4">
              <p className="text-muted text-sm font-medium tracking-widest uppercase">
                Design system verification
              </p>

              <h1 className="font-display text-4xl font-extrabold tracking-tight sm:text-6xl">
                Connect. Share.
                <span className="block">Discover.</span>
              </h1>

              <p className="text-muted mx-auto max-w-lg text-lg leading-relaxed">
                A new social experience for people, creators and businesses.
              </p>
            </div>

            <WaitlistButton />

            <div className="flex flex-wrap justify-center gap-3">
              <Button variant="secondary">Secondary</Button>

              <Button variant="outline">Outline</Button>

              <Button variant="ghost">Ghost</Button>

              <Button disabled>Disabled</Button>
            </div>

            <div className="grid w-full max-w-3xl grid-cols-2 gap-4 sm:grid-cols-5">
              {colours.map((colour) => (
                <div key={colour.name} className="space-y-2">
                  <div className={`h-24 rounded-xl ${colour.className}`} />

                  <p className="font-medium">{colour.name}</p>

                  <p className="text-muted text-sm">{colour.hex}</p>
                </div>
              ))}
            </div>

            <p className="text-muted text-sm">Temporary component verification page</p>
          </div>
        </Container>
      </section>

      <section id={siteConfig.waitlist.sectionId} className="bg-espresso scroll-mt-24 py-24">
        <Container>
          <div className="flex flex-col items-center gap-8">
            <BrandLogo theme="dark" linked={false} />

            <SectionHeading
              eyebrow="Dark theme verification"
              title="Be part of what comes next."
              description="The Tally registration form will be integrated during the landing page implementation phase."
              theme="dark"
              align="center"
            />
          </div>
        </Container>
      </section>
    </main>
  );
}
