# ajexjoshy.com — Personal Portfolio

Personal portfolio, project case studies, and technical notes for **Ajex Joshy**, built with **Next.js 16 (App Router)**, **React 19**, **TypeScript**, **Tailwind CSS v4**, and **MDX**.

🌐 **Live:** [ajexjoshy.com](https://ajexjoshy.com)

---

## Features

- **Work & Case Studies (`/work`):** Structured project showcase and detailed engineering case studies driven by typed data in `data/projects.ts`.
- **Technical Notes (`/notes`):** Markdown/MDX blog powered by `next-mdx-remote` and `gray-matter` with files in `content/notes/`.
- **About & Experience (`/about`):** Profile, skills, and engineering timeline sourced from `data/profile.ts`, `data/skills.ts`, and `data/experience.ts`.
- **Motion & UI:** Smooth animations with `framer-motion`, icons via `lucide-react`, and utility styling with `tailwind-merge` + `clsx`.
- **SEO Ready:** Dynamic `sitemap.ts`, `robots.ts`, and custom SVG icon.

---

## Tech Stack

- **Framework:** Next.js `16.5.3` (App Router) & React `19.3.1`
- **Language:** TypeScript `^5`
- **Styling:** Tailwind CSS `4.3.3` (`@tailwindcss/turbopack`)
- **Content:** `next-mdx-remote`, `gray-matter`
- **Animation & Icons:** `framer-motion`, `lucide-react`
- **Package Manager:** `pnpm@12.29.0`

---

## Project Structure

```text
portfolio/
├── app/                # App Router pages (about, notes, work, api, sitemap, robots)
├── components/         # Reusable UI components
├── content/notes/      # MDX technical notes
├── data/               # Typed content (profile, projects, experience, skills, navigation)
├── lib/                # Shared helpers and MDX utilities
└── public/             # Static assets
```

---

## Getting Started

```bash
git clone https://github.com/Ajex-Joshy/portfolio.git
cd portfolio
pnpm install
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## Scripts

```bash
pnpm dev      # Start Next.js development server
pnpm build    # Build production bundle
pnpm start    # Start production server
pnpm lint     # Run ESLint
```
