import { BrandIllustration } from "@/components/ui/brand-illustration";

export function CreatorVisual() {
  return (
    <BrandIllustration
      src="/illustrations/creators.webp"
      alt="Illustrated hands holding a smartphone, representing digital content creation."
      width={1200}
      height={791}
      className="max-w-xl rounded-3xl"
    />
  );
}
