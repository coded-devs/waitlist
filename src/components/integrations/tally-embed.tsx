import Script from "next/script";

import { siteConfig } from "@/config/site";

export function TallyEmbed() {
  const embedUrl =
    `https://tally.so/embed/${siteConfig.waitlist.formId}` +
    "?hideTitle=1&transparentBackground=1&dynamicHeight=1";

  return (
    <div className="w-full">
      <iframe
        src={embedUrl}
        data-tally-src={embedUrl}
        title="Twizrr Beta Waitlist Registration"
        loading="lazy"
        width="100%"
        height="600"
        className="block w-full border-0"
      />

      <Script
        id="tally-embed-script"
        src="https://tally.so/widgets/embed.js"
        strategy="afterInteractive"
      />

      <p className="text-muted mt-5 text-center text-sm">
        Having trouble loading the form?{" "}
        <a
          href={siteConfig.waitlist.formUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="text-berry font-medium underline underline-offset-4"
        >
          Open the registration form directly
        </a>
        .
      </p>
    </div>
  );
}
