import { ArrowUpRight } from "lucide-react";
import Image from "next/image";

import { Container } from "@/components/ui/container";
import { BrandLogo } from "@/components/ui/brand-logo";
import { SocialIcon } from "@/components/ui/social-icon";
import { siteConfig } from "@/config/site";
import { socialConfig } from "@/config/socials";

const footerLinks = [
  {
    label: "About Twizrr",
    href: "#about",
  },
  {
    label: "For People",
    href: "#audience",
  },
  {
    label: "For Creators",
    href: "#creators",
  },
  {
    label: "For Businesses",
    href: "#businesses",
  },
  {
    label: "FAQs",
    href: "#faq",
  },
];

export function Footer() {
  return (
    <footer className="bg-espresso text-bianca pt-16 pb-8">
      <Container>
        <div className="grid gap-12 md:grid-cols-2">
          <div>
            <BrandLogo theme="dark" />

            <p className="text-bianca/75 mt-6 max-w-sm leading-relaxed">
              A social platform bringing people, creators and businesses together to connect,
              share, discover and grow.
            </p>

            <div className="mt-8">
              <p className="mb-4 text-sm font-medium">Follow our journey</p>

              <nav aria-label="Twizrr social media" className="flex flex-wrap items-center gap-3">
                {socialConfig.links.map((social) => (
                  <a
                    key={social.name}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Follow Twizrr on ${social.name}`}
                    className="border-bianca/25 text-bianca hover:border-saffron hover:bg-saffron hover:text-espresso flex size-11 items-center justify-center rounded-full border transition-colors motion-reduce:transition-none"
                  >
                    <SocialIcon name={social.icon} />
                  </a>
                ))}
              </nav>

              <p className="text-bianca/60 mt-3 text-sm">{socialConfig.handle}</p>
            </div>
          </div>

          <div>
            <h2 className="font-display text-saffron mb-5 text-lg font-bold">Explore Twizrr</h2>

            <nav aria-label="Footer navigation" className="grid grid-cols-2 gap-4">
              {footerLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="text-bianca/75 hover:text-saffron text-sm transition-colors motion-reduce:transition-none"
                >
                  {link.label}
                </a>
              ))}

              <a
                href="#community"
                className="text-bianca/75 hover:text-saffron text-sm transition-colors motion-reduce:transition-none"
              >
                Community
              </a>

              <a
                href={`#${siteConfig.waitlist.sectionId}`}
                className="text-saffron inline-flex items-center gap-2 text-sm font-medium"
              >
                Join the Waitlist
                <ArrowUpRight className="size-4" aria-hidden="true" />
              </a>
            </nav>
          </div>
        </div>

        <div className="border-bianca/15 mt-12 flex flex-col gap-4 border-t pt-6 text-sm sm:flex-row sm:items-center sm:justify-between">
          <p className="text-bianca/60">© 2026 CodedDevs Technology LTD. All rights reserved.</p>

          <a
            href="https://codeddevs.org"
            target="_blank"
            rel="noopener noreferrer"
            className="text-bianca/60 hover:text-bianca inline-flex w-fit items-center gap-2 transition-colors motion-reduce:transition-none"
          >
            <span>A product of</span>
            <Image
              src="/attribution/codeddevs-icon.png"
              alt=""
              width={24}
              height={24}
              className="size-5 rounded object-cover"
            />
            <span>CodedDevs Technology LTD</span>
          </a>
        </div>
      </Container>
    </footer>
  );
}
