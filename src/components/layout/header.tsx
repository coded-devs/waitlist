"use client";

import { useEffect, useId, useRef, useState } from "react";
import { Menu, X } from "lucide-react";
import { motion, useReducedMotion, type Variants } from "motion/react";

import { Container } from "@/components/ui/container";
import { BrandLogo } from "@/components/ui/brand-logo";
import { WaitlistButton } from "@/components/ui/waitlist-button";
import { navigation } from "@/content/waitlist";

const headerButtonStyles = "bg-espresso text-bianca hover:bg-espresso/85";

const mobileMenuVariants: Variants = {
  closed: {
    height: 0,
    opacity: 0,
    transition: {
      height: { duration: 0.3, ease: [0.4, 0, 0.2, 1] },
      opacity: { duration: 0.16 },
      when: "afterChildren",
    },
  },
  open: {
    height: "auto",
    opacity: 1,
    transition: {
      height: { duration: 0.42, ease: [0.22, 1, 0.36, 1] },
      opacity: { duration: 0.2, delay: 0.04 },
      when: "beforeChildren",
    },
  },
};

const mobileMenuItemVariants: Variants = {
  closed: { opacity: 0, y: -8 },
  open: { opacity: 1, y: 0, transition: { duration: 0.22 } },
};

export function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const shouldReduceMotion = useReducedMotion();
  const menuId = useId();
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const menuVariants = shouldReduceMotion
    ? {
        closed: { height: 0, opacity: 0, transition: { duration: 0 } },
        open: { height: "auto", opacity: 1, transition: { duration: 0 } },
      }
    : mobileMenuVariants;
  const menuItemVariants = shouldReduceMotion
    ? {
        closed: { opacity: 0, transition: { duration: 0 } },
        open: { opacity: 1, transition: { duration: 0 } },
      }
    : mobileMenuItemVariants;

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
            className="text-espresso hover:text-espresso/70 flex size-11 items-center justify-center transition-colors motion-reduce:transition-none md:hidden"
          >
            {isOpen ? (
              <X className="size-6" aria-hidden="true" />
            ) : (
              <Menu className="size-6" aria-hidden="true" />
            )}
          </button>
        </div>

        {/* Mobile navigation */}
        <motion.nav
          id={menuId}
          aria-label="Mobile navigation"
          aria-hidden={!isOpen}
          inert={!isOpen}
          initial={false}
          animate={isOpen ? "open" : "closed"}
          variants={menuVariants}
          className="overflow-hidden md:hidden"
        >
          <motion.div
            variants={{
              open: {
                transition: {
                  staggerChildren: shouldReduceMotion ? 0 : 0.065,
                  delayChildren: shouldReduceMotion ? 0 : 0.04,
                },
              },
              closed: {
                transition: {
                  staggerChildren: shouldReduceMotion ? 0 : 0.035,
                  staggerDirection: -1,
                },
              },
            }}
            className="border-espresso/15 flex flex-col gap-2 border-t pt-4 pb-6"
          >
            {navigation.map((item) => (
              <motion.a
                key={item.href}
                href={item.href}
                onClick={() => setIsOpen(false)}
                variants={menuItemVariants}
                className="text-espresso hover:bg-espresso/10 rounded-lg px-3 py-3 font-medium transition-colors motion-reduce:transition-none"
              >
                {item.label}
              </motion.a>
            ))}

            <motion.div
              variants={menuItemVariants}
              className="mt-4"
              onClick={() => setIsOpen(false)}
            >
              <WaitlistButton className={`w-full justify-center ${headerButtonStyles}`} />
            </motion.div>
          </motion.div>
        </motion.nav>
      </Container>
    </header>
  );
}
