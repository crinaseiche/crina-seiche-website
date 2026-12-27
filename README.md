# Crina Seiche - Senior Software Engineer

A bilingual personal portfolio website built with modern web technologies, showcasing over a decade of professional experience in web development, PHP, Laravel, and microservices architecture.

## 🌐 Live Site
[crinaseiche.pages.dev](https://crinaseiche.pages.dev)

## ✨ Features
- **Bilingual Support** - English & Romanian
- **Responsive Design** - Mobile-first approach
- **Selected Engineering Projects** - Data-driven project cards (`src/data/projects.ts`)
- **Accessible** - WCAG AA colour contrast, skip link, keyboard-operable mobile menu
- **SEO** - Canonical + hreflang, Open Graph/Twitter image, JSON-LD, sitemap, robots.txt

## 🛠️ Tech Stack
- **Framework:** Astro 7
- **Styling:** Tailwind CSS 3 (via PostCSS, `postcss.config.mjs`)
- **Fonts:** Crimson Text (serif), Inter (sans-serif)
- **Deployment:** Cloudflare Pages
- **Node.js:** 24 (pinned in `.nvmrc`; Astro 7 needs 22.23.4 or newer)

## 🤖 AI-Assisted Development
Built with AI-augmented development using **Claude Code**, combining human direction with AI implementation for rapid iteration and problem-solving.

## 📋 Sections
- **Hero** - Positioning, availability, working preferences, primary actions
- **What I Bring** - Domain, modernization and leadership pillars, plus how I work
- **Selected Engineering Projects** - DayNest, Charging Station Manager, Findora
- **Experience** - Condensed timeline, education, certifications, languages
- **Technical Expertise** - Compact grouped skills
- **Work With Me & Contact** - Roles and B2B contracts, plus independent business projects

## ✏️ Content
- **Projects:** edit `src/data/projects.ts`. Media (`image`, `video`, `architecture`, `extraction`) and links (`github`, `ci`, `demoVideo`, `caseStudy`) are optional; a card renders only what is set. Add only verified functionality and metrics.
- **Project videos:** self-hosted in `public/videos/` (Cloudflare Pages limit: 25 MiB per file). `functions/videos/` adds the byte-range responses that Safari needs.
- **CV download:** disabled until an approved PDF exists. Copy the PDF into `public/` and set `cv.en` / `cv.ro` in `src/data/site.ts` (e.g. `'/Crina_Seiche_CV.pdf'`). The "Download CV" buttons then appear in the hero, experience and contact sections.
- **Open Graph image:** `public/og-image.png` (1200×630).

## 📄 License
Personal portfolio - contact for usage inquiries
