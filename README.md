# Amar Sathani — AI Quality Engineering Portfolio

Personal portfolio site positioning me for AI Quality Engineering, Senior SDET, and Quality Engineering Lead roles at product companies.

Built with **Next.js 15 (App Router)**, **TypeScript**, **Tailwind CSS**, **Framer Motion**, and **Lucide Icons**.

## Local development

```bash
# 1. Install dependencies
npm install

# 2. Start the dev server
npm run dev

# 3. Open http://localhost:3000
```

## Project structure

```
portfolio-ai/
├── app/
│   ├── layout.tsx        # Root layout, fonts, metadata
│   ├── page.tsx          # Home page (composes all sections)
│   └── globals.css       # Tailwind + custom CSS
├── components/
│   ├── Navbar.tsx
│   ├── Hero.tsx
│   ├── About.tsx
│   ├── Experience.tsx    # Tabbed job history
│   ├── AISection.tsx     # AI/RAG/LLM capabilities
│   ├── Skills.tsx        # Categorized skill groups
│   ├── Projects.tsx      # Case studies
│   ├── Contact.tsx       # Form + mailto fallback
│   ├── Footer.tsx
│   ├── SectionHeading.tsx
│   └── AnimatedBackground.tsx  # Particle canvas
├── lib/
│   └── data.ts           # All content lives here — edit this file
├── public/               # Drop resume.pdf and profile.jpg here
├── package.json
├── tsconfig.json
├── tailwind.config.ts
├── next.config.mjs
└── postcss.config.mjs
```

## Customizing content

All content (profile, experience, skills, projects, AI capabilities) is centralized in [`lib/data.ts`](./lib/data.ts). Edit that file — no need to touch component code for content updates.

## Add your assets

Drop these files into `public/`:

- `resume.pdf` — downloadable resume (linked from Hero + Navbar)
- `profile.jpg` — photo for the About section (optional; update `About.tsx` to use `next/image`)
- `favicon.ico` — browser tab icon

## Deploy to Vercel

1. Push this repo to GitHub.
2. Import the repo at [vercel.com/new](https://vercel.com/new).
3. Vercel auto-detects Next.js — click **Deploy**.
4. First deploy is live in ~60 seconds. Every push to `main` triggers a new deploy.

## Push to GitHub

```bash
git init
git add .
git commit -m "Initial portfolio commit"
git branch -M main
git remote add origin https://github.com/<your-username>/<repo-name>.git
git push -u origin main
```

## What's included vs. what you'd extend

**Included (production-ready):**
- Responsive dark-mode design with glassmorphism + animated particle background
- Hero, About, Experience (tabbed), AI Engineering, Skills, Projects, Contact, Footer
- SEO metadata + Open Graph
- Mobile navigation
- Smooth scroll + reveal-on-scroll animations
- Accessible focus states + semantic HTML

**Natural next steps:**
- Wire the contact form to a real backend (Resend, Formspree, EmailJS, or a Next.js API route).
- Add a `/blog` section with MDX if you want to publish articles on RAG/QE.
- Expand `Projects.tsx` into per-project pages (`app/projects/[slug]/page.tsx`) for deeper case studies.
- Add a real photo and replace the placeholder in `About.tsx`.
- Add Three.js / React Three Fiber if you want a 3D hero (currently canvas-based particles for lower complexity).

## Tech stack rationale

- **Next.js 15 App Router** — SSR/SSG out of the box, great for SEO and Vercel deploy.
- **Tailwind CSS** — utility-first, keeps styles co-located with markup.
- **Framer Motion** — battle-tested animation library, gracefully degrades.
- **Canvas particles (not Three.js)** — same visual effect at ~1% of the JS bundle.
- **TypeScript strict mode** — catches errors before runtime.
