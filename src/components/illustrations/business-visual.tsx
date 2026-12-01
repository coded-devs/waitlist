import { BrandIllustration } from "@/components/ui/brand-illustration";

export function BusinessVisual() {
  return (
    <BrandIllustration
      src="/illustrations/businesses.webp?v=20261201"
      unoptimized
      alt="An illustrated storefront displaying the Twizrr brand mark."
      width={1800}
      height={1200}
      className="bg-berry aspect-[3/2] max-w-xl rounded-3xl"
      imageClassName="h-full object-contain"
    />
  );
}
