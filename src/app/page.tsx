import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";

import { Hero } from "@/components/sections/hero";
import { WhatIsTwizrr } from "@/components/sections/what-is-twizrr";
import { WhyTwizrr } from "@/components/sections/why-twizrr";
import { ForPeople } from "@/components/sections/for-people";
import { ForCreators } from "@/components/sections/for-creators";
import { ForBusinesses } from "@/components/sections/for-businesses";
import { FeedDiscovery } from "@/components/sections/feed-discovery";
import { ClosingCTA } from "@/components/sections/closing-cta";
import { Waitlist } from "@/components/sections/waitlist";
import { FAQ } from "@/components/sections/faq";
import { Community } from "@/components/sections/community";

export default function Home() {
  return (
    <>
      <a
        href="#main-content"
        className="bg-bianca text-espresso sr-only z-100 rounded-md px-4 py-3 focus:not-sr-only focus:fixed focus:top-4 focus:left-4"
      >
        Skip to main content
      </a>

      <Header />

      <main id="main-content" tabIndex={-1}>
        <Hero />
        <WhatIsTwizrr />
        <WhyTwizrr />
        <ForPeople />
        <ForCreators />
        <ForBusinesses />
        <FeedDiscovery />
        <ClosingCTA />
        <Waitlist />
        <FAQ />
        <Community />
      </main>

      <Footer />
    </>
  );
}
