"use client";

import { useEffect, useId, useRef, useState } from "react";
import { Menu, X } from "lucide-react";

import { Container } from "@/components/ui/container";
import { BrandLogo } from "@/components/ui/brand-logo";
import { WaitlistButton } from "@/components/ui/waitlist-button";
import { navigation } from "@/content/waitlist";

const headerButtonStyles = "bg-espresso text-bianca hover:bg-espresso/85";

export function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const menuId = useId();
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!isOpen) return;

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setIsOpen(false);
        menuButtonRef.current?.focus();
      }
    }

    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen]);

  return (
    <header className="border-espresso/10 bg-saffron text-espresso sticky top-0 z-50 border-b">
      <Container>
        <div className="flex h-20 items-center justify-between gap-6">
          <BrandLogo theme="light" priority />

          {/* Desktop navigation */}
          <nav aria-label="Main navigation" className="hidden items-center gap-8 md:flex">
            {navigation.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="text-espresso hover:text-espresso/70 text-sm font-medium transition-colors motion-reduce:transition-none"
              >
                {item.label}
              </a>
            ))}

            <WaitlistButton size="sm" className={headerButtonStyles} />
          </nav>

          {/* Mobile navigation toggle */}
          <button
            ref={menuButtonRef}
            type="button"
            aria-label={isOpen ? "Close menu" : "Open menu"}
            aria-expanded={isOpen}
            aria-controls={menuId}
            onClick={() => setIsOpen((current) => !current)}
            className="border-espresso/20 text-espresso hover:bg-espresso/10 flex size-11 items-center justify-center rounded-full border transition-colors motion-reduce:transition-none md:hidden"
          >
            {isOpen ? (
              <X className="size-6" aria-hidden="true" />
            ) : (
              <Menu className="size-6" aria-hidden="true" />
            )}
          </button>
        </div>

        {/* Mobile navigation */}
        <nav
          id={menuId}
          hidden={!isOpen}
          aria-label="Mobile navigation"
          className="border-espresso/15 border-t pt-4 pb-6 md:hidden"
        >
          <div className="flex flex-col gap-2">
            {navigation.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setIsOpen(false)}
                className="text-espresso hover:bg-espresso/10 rounded-lg px-3 py-3 font-medium transition-colors motion-reduce:transition-none"
              >
                {item.label}
              </a>
            ))}

            <div className="mt-4" onClick={() => setIsOpen(false)}>
              <WaitlistButton className={`w-full justify-center ${headerButtonStyles}`} />
            </div>
          </div>
        </nav>
      </Container>
    </header>
  );
}
