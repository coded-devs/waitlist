"use client";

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
  unoptimized?: boolean;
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
  unoptimized = false,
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
        unoptimized={unoptimized}
        onError={(event) => {
          event.currentTarget.style.display = "none";
        }}
        className={cn("block h-auto w-full object-contain", imageClassName)}
      />
    </div>
  );
}
