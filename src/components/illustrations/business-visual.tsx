import { BrandIllustration } from "@/components/ui/brand-illustration";

export function BusinessVisual() {
  return (
    <BrandIllustration
      src="/illustrations/businesses.webp"
      alt="An illustrated storefront displaying the Twizrr brand mark."
      width={1200}
      height={578}
      className="max-w-xl rounded-3xl"
    />
  );
}
