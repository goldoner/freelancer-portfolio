# Aleksandr Grek — Portfolio

Personal landing page for **Aleksandr Grek**, Senior Software Engineer (Java / Spring Boot, backend & full-stack) based in Vienna, Austria.

🌐 **Live:** [aleksandr-grek.netlify.app](https://aleksandr-grek.netlify.app)

---

## About

A dark-themed, animated personal portfolio built with **Next.js 16**, **Framer Motion**, and **Tailwind CSS v4**. Features smooth scroll sections, interactive spotlight effects, a typewriter hero with profile photo, and cross-browser compatible rendering — all statically generated with no external runtime dependencies.

## Tech Stack

| Layer | Technology |
|---|---|
| Framework | Next.js 16 (App Router) |
| Language | TypeScript |
| Styling | Tailwind CSS v4 |
| Animation | Framer Motion |
| Icons | Lucide React + custom SVGs |
| Font | Geist (via `next/font`) |

## Sections

- **Navbar** — Scroll progress bar, active-section highlight, EN/DE switch, theme toggle
- **Hero** — Profile photo, animated typewriter ("Senior Software Engineer."), availability badge, CTA links
- **About** — Count-up stats, story, "what I bring to a team" cards
- **Skills** — Structured skills table by domain, core skills highlighted
- **Experience** — Scroll-drawn timeline: Wüstenrot · Porsche Informatik · GridData · Fiverr + Education, Training & Conferences
- **Contact** — Email, GitHub, LinkedIn, Telegram, location

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Build & Deploy

```bash
npm run build
npm start
```

**Deploy to Vercel** (recommended — connect your GitHub repo at [vercel.com/new](https://vercel.com/new) for automatic deployments on push).

## Project Structure

```
src/
├── app/
│   ├── globals.css       # Tailwind + spotlight keyframe + reduced-motion rules
│   ├── layout.tsx        # Metadata, SEO, fonts
│   └── page.tsx          # Section composition
├── components/
│   ├── sections/
│   │   ├── Navbar.tsx
│   │   ├── Hero.tsx
│   │   ├── About.tsx
│   │   ├── Stack.tsx
│   │   ├── Experience.tsx
│   │   └── Contact.tsx
│   └── ui/
│       ├── animated-background.tsx
│       ├── count-up.tsx
│       ├── language-provider.tsx
│       ├── motion-provider.tsx
│       ├── rich-text.tsx
│       ├── social-icons.tsx
│       ├── spotlight.tsx
│       ├── theme-provider.tsx
│       └── typewriter-effect.tsx
└── lib/
    ├── i18n.ts
    └── utils.ts
```

## Contact

- Email: [goldoner@gmail.com](mailto:goldoner@gmail.com)
- GitHub: [github.com/goldoner](https://github.com/goldoner)
- LinkedIn: [linkedin.com/in/aleksandr-grek-79137b1a8](https://www.linkedin.com/in/aleksandr-grek-79137b1a8/)
- Location: Vienna, Austria
