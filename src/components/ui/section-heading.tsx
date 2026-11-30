import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

type SectionHeadingProps = {
  eyebrow?: string;
  title: ReactNode;
  description?: ReactNode;
  align?: "left" | "center";
  theme?: "light" | "dark";
  className?: string;
  id?: string;
};

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  theme = "light",
  className,
  id,
}: SectionHeadingProps) {
  const isDark = theme === "dark";

  return (
    <div
      className={cn(
        "flex flex-col gap-4",
        align === "center" ? "mx-auto items-center text-center" : "items-start text-left",
        className,
      )}
    >
      {eyebrow && (
        <p
          className={cn(
            "text-sm font-medium tracking-widest uppercase",
            isDark ? "text-saffron" : "text-muted",
          )}
        >
          {eyebrow}
        </p>
      )}

      <h2
        id={id}
        className={cn(
          "font-display max-w-3xl text-3xl font-bold tracking-tight",
          "sm:text-4xl lg:text-5xl",
          isDark ? "text-bianca" : "text-espresso",
        )}
      >
        {title}
      </h2>

      {description && (
        <div
          className={cn(
            "max-w-xl text-base leading-relaxed sm:text-lg",
            isDark ? "text-bianca/85" : "text-muted",
          )}
        >
          {description}
        </div>
      )}
    </div>
  );
}
