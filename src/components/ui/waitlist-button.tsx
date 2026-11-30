import { ArrowUpRight } from "lucide-react";

import { siteConfig } from "@/config/site";
import { buttonStyles } from "@/components/ui/button";

type WaitlistButtonProps = {
  className?: string;
  size?: "sm" | "md" | "lg";
  showIcon?: boolean;
};

export function WaitlistButton({ className, size = "lg", showIcon = true }: WaitlistButtonProps) {
  return (
    <a
      href={`#${siteConfig.waitlist.sectionId}`}
      className={buttonStyles({
        variant: "primary",
        size,
        className,
      })}
    >
      Join the Waitlist
      {showIcon && <ArrowUpRight className="size-5 shrink-0" aria-hidden="true" />}
    </a>
  );
}
