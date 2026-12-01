import { BrandIllustration } from "@/components/ui/brand-illustration";

export function IntroductionVisual() {
  return (
    <BrandIllustration
      src="/illustrations/introduction.webp"
      alt="Illustration representing familiar social media experiences."
      width={1200}
      height={398}
      className="max-w-4xl rounded-2xl"
      sizes="(max-width: 768px) 90vw, 896px"
    />
  );
}
