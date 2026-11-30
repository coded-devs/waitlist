import Image from "next/image";

import { cn } from "@/lib/utils";

type BrandIllustrationProps = {
  src: string;
  alt: string;
  width: number;
  height: number;
  className?: string;
  imageClassName?: string;
  priority?: boolean;
  sizes?: string;
};

export function BrandIllustration({
  src,
  alt,
  width,
  height,
  className,
  imageClassName,
  priority = false,
  sizes = "(max-width: 768px) 90vw, 600px",
}: BrandIllustrationProps) {
  return (
    <div className={cn("relative mx-auto w-full overflow-hidden", className)}>
      <Image
        src={src}
        alt={alt}
        width={width}
        height={height}
        priority={priority}
        sizes={sizes}
        className={cn("block h-auto w-full object-contain", imageClassName)}
      />
    </div>
  );
}
