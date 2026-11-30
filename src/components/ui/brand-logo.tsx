import Image from "next/image";
import Link from "next/link";

import { cn } from "@/lib/utils";

type BrandLogoProps = {
  theme?: "light" | "dark";
  className?: string;
  priority?: boolean;
  linked?: boolean;
};

const logoVariants = {
  light: "/brand/logo-1.svg",
  dark: "/brand/logo-3.svg",
} as const;

export function BrandLogo({
  theme = "light",
  className,
  priority = false,
  linked = true,
}: BrandLogoProps) {
  const logo = (
    <Image
      src={logoVariants[theme]}
      alt="Twizrr"
      width={600}
      height={143}
      priority={priority}
      className={cn("h-auto w-36 sm:w-40", className)}
    />
  );

  if (!linked) {
    return logo;
  }

  return (
    <Link href="/" aria-label="Twizrr home" className="inline-flex shrink-0">
      {logo}
    </Link>
  );
}
