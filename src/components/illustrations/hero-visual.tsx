import { BrandIllustration } from "@/components/ui/brand-illustration";

export function HeroVisual() {
  return (
    <BrandIllustration
      src="/illustrations/hero.webp"
      alt="Illustrated person looking curiously over a smartphone."
      width={1200}
      height={960}
      priority
      sizes="(max-width: 640px) 90vw, 480px"
      className="bg-berry aspect-[5/4] max-w-120 rounded-4xl"
      imageClassName="h-full object-contain"
    />
  );
}
