import { BrandIllustration } from "@/components/ui/brand-illustration";

export function CreatorVisual() {
  return (
    <BrandIllustration
      src="/illustrations/creators.webp?v=20261201"
      unoptimized
      alt="Illustrated hands holding a smartphone, representing digital content creation."
      width={1800}
      height={1200}
      className="bg-berry aspect-[3/2] max-w-xl rounded-3xl"
      imageClassName="h-full object-contain"
    />
  );
}
