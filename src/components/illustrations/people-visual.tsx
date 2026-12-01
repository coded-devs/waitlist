import { BrandIllustration } from "@/components/ui/brand-illustration";

export function PeopleVisual() {
  return (
    <BrandIllustration
      src="/illustrations/people.webp?v=20261201"
      unoptimized
      alt="Smartphones, conversation bubbles and hearts illustrating social connections."
      width={1800}
      height={1200}
      className="bg-berry aspect-[3/2] max-w-xl rounded-3xl"
      imageClassName="h-full object-contain"
    />
  );
}
