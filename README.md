# Atul Kumar — Portfolio

Personal portfolio site for **Atul Kumar**, Senior React Frontend Engineer.
Built as a premium, production-ready single-page site targeting Senior React
Frontend Engineer roles — dark, glassmorphic, animated, and fully responsive.

## Tech Stack

| Layer          | Choice                                            |
| -------------- | ------------------------------------------------- |
| Framework      | React 19 + TypeScript                             |
| Build tool     | Vite                                              |
| Routing        | React Router                                      |
| Styling        | Tailwind CSS v4 (`@tailwindcss/vite`)             |
| Components     | shadcn/ui-style primitives (hand-authored, `cva`) |
| Animation      | Framer Motion                                     |
| Icons          | lucide-react, react-icons (`si`, `fa6`)           |
| Linting/format | ESLint 9 (flat config) + Prettier                 |

## Features

- Hero, About, Skills, Tech Stack marquee, interactive Experience timeline,
  Featured Projects (case studies), Achievements, Services, Contact, Footer
- Scroll-spy navigation, scroll-reveal animations, animated stat counters
- Interactive accordion-based experience timeline
- Contact form (client-side validated, opens a pre-filled `mailto:` — no
  backend, nothing leaves the page silently) + email copy-to-clipboard
- Resume download button, back-to-top button, custom cursor (desktop only,
  respects `prefers-reduced-motion`), animated loading screen
- Route-based code splitting (`React.lazy` + `Suspense`) for below-the-fold
  sections
- Accessible: semantic landmarks, ARIA labels, keyboard-navigable, honors
  `prefers-reduced-motion`

## Project Structure

```
src/
 ├── assets/        # static images/icons bundled by Vite
 ├── components/
 │   ├── ui/         # shadcn/ui-style primitives (Button, Card, Badge, …)
 │   └── common/     # shared app components (Header, Footer, Reveal, …)
 ├── sections/       # one file per homepage section
 ├── layouts/        # MainLayout (Header + Footer + global overlays)
 ├── hooks/          # useScrollSpy, useCountUp, useContactForm, …
 ├── context/        # UIContext (mobile nav state, custom-cursor variant)
 ├── data/           # content extracted from the resume — single source of truth
 ├── utils/          # cn() class-merge helper
 ├── routes/         # Home, NotFound
 ├── App.tsx
 └── main.tsx
```

Content lives entirely in `src/data/*.ts` — update those files to change
copy, skills, experience, or projects without touching component code.

## Getting Started

```bash
npm install
npm run dev       # start dev server at http://localhost:5173
npm run build     # type-check + production build to dist/
npm run preview   # preview the production build locally
npm run lint      # ESLint
npm run format    # Prettier — write
```

## Content Notes

- **Resume download**: `public/Atul_Kumar_Resume.pdf` is served at
  `/Atul_Kumar_Resume.pdf`. Replace this file with your latest resume before
  each deploy — the download button always points at this path.
- **Featured Projects**: these are confidential enterprise client
  engagements delivered through Nagarro and GlobalLogic, so end-client names
  are intentionally genericized (e.g. "Government-affiliated digital
  initiative — Saudi Arabia" instead of the actual program name) to respect
  client confidentiality — only the employer names are disclosed. They're
  presented as case studies with real scope and measured impact rather than
  public demo/GitHub links.
- **LinkedIn URL**: set in `src/data/profile.ts` (`profile.social.linkedin`)
  — double-check it points at the right profile before deploying.

## Deployment (Vercel)

This repo includes a `vercel.json` with an SPA rewrite so client-side routes
resolve correctly.

1. Push this repository to GitHub (see below).
2. Go to [vercel.com/new](https://vercel.com/new) and import the GitHub repo.
3. Framework preset: **Vite**. Build command: `npm run build`. Output
   directory: `dist`. (Vercel auto-detects all three.)
4. Deploy — Vercel gives you a production URL and redeploys automatically on
   every push to `main`.

### Pushing to GitHub

```bash
git init
git add .
git commit -m "Initial commit: portfolio site"
git branch -M main
git remote add origin https://github.com/<your-username>/atul-kumar-portfolio.git
git push -u origin main
```

## License

Personal project — all rights reserved.
