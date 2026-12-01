import { BrandIllustration } from "@/components/ui/brand-illustration";

export function IntroductionVisual() {
  return (
    <BrandIllustration
      src="/illustrations/banner.webp?v=20261201"
      alt="Twizrr introduction banner."
      width={2400}
      height={800}
      unoptimized
      className="bg-berry aspect-[3/1] max-w-4xl rounded-2xl"
      imageClassName="h-full object-cover"
    />
  );
}
