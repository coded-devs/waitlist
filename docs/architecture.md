# Technical Architecture

## Overview

Twizrr Waitlist is a static-first Next.js application
designed to communicate the Twizrr product vision
and collect beta waitlist registrations through Tally.

## Directory Responsibilities

- src/app: Routes, root layout and global styles.
- src/components/ui: Shared UI primitives.
- src/components/layout: Header and footer.
- src/components/sections: Landing page sections.
- src/components/motion: Reusable animation components.
- src/components/illustrations: Product storytelling visuals.
- src/components/integrations: Third-party integrations.
- src/config: Site configuration and typography.
- src/content: Landing page content.
- src/hooks: Reusable React hooks.
- src/lib: Shared utility functions.
- src/assets/fonts: Approved local font assets.
- public: Public production assets.
- tests/e2e: End-to-end tests.

## Architectural Principles

1. Prefer static rendering.
2. Use Server Components by default.
3. Introduce Client Components only where necessary.
4. Centralize design tokens and site configuration.
5. Maintain responsive and accessible layouts.
6. Avoid unnecessary dependencies and abstractions.
7. Preserve official Twizrr branding.
8. Keep animations lightweight.
9. Respect reduced-motion preferences.

## Registration

Tally handles waitlist registration and submission
management.

No custom registration backend, database or
authentication system is required.

## Beta Scope

The first beta focuses on the social experience.

Commerce, escrow, inventory, order management and
creator monetization are future product capabilities
and must not be presented as available in the initial beta.
