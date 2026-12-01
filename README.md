# Twizrr Beta Waitlist

The official beta waitlist website for Twizrr, a social
platform for people, creators and businesses to connect,
share and discover content.

## Technology Stack

- Next.js
- React
- TypeScript
- Tailwind CSS
- Motion
- Lucide React
- pnpm
- Vercel
- GitHub Actions

## Getting Started

Install dependencies:

pnpm install

Start the development server:

pnpm dev

Open http://localhost:3000.

## Development Commands

| Command           | Purpose                       |
| ----------------- | ----------------------------- |
| pnpm dev          | Start development server      |
| pnpm build        | Create production build       |
| pnpm lint         | Run ESLint                    |
| pnpm typecheck    | Validate TypeScript           |
| pnpm format       | Format source files           |
| pnpm format:check | Check formatting              |
| pnpm check        | Run lint, typecheck and build |

## Brand Identity

Primary typeface: Syne.

Secondary typeface: Cabinet Grotesk.

Official colours:

- Saffron: #E8A020
- Espresso: #1C1208
- Berry: #C2185B
- Bianca: #FBF7F2
- Mocha: #6B5B4E

## Landing Page Illustrations

Add or replace image files in `public/illustrations/` using these exact names and canvas sizes. Keep the listed aspect ratio so each image fits its section.

| Section                 | File name         | Design canvas  | Ratio |
| ----------------------- | ----------------- | -------------- | ----- |
| Hero                    | `hero.webp`       | 1200 × 960 px  | 5:4   |
| Meet Twizrr banner      | `banner.webp`     | 2400 × 800 px  | 3:1   |
| Feed & Discovery banner | `banner2.webp`    | 2400 × 800 px  | 3:1   |
| For People              | `people.webp`     | 1800 × 1200 px | 3:2   |
| For Creators            | `creators.webp`   | 1800 × 1200 px | 3:2   |
| For Business            | `businesses.webp` | 1800 × 1200 px | 3:2   |
| WhatsApp community QR   | `whatsapp-qr.png` | 1200 × 1200 px | 1:1   |

All listed images show a berry placeholder while their files are missing. Add or replace the image in `public/illustrations/` with the matching name to display it; no component changes are needed.

For the QR image, use a 1200 × 1200 px Canva canvas. Keep the QR code black on white with a clear margin on all sides so it remains easy to scan. The website scales it down to fit the QR slot.

## Architecture

The application follows a static-first, component-based
architecture using the Next.js App Router.

Registration is handled by Tally. The application does
not require a separate registration API or database.
