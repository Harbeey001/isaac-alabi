# Architectural Designer Portfolio — React + Vite

A deliberately restrained architecture portfolio built with React and Vite.

## Design direction

The redesign moves away from generic AI-style landing-page patterns and treats the site more like an independent architecture practice portfolio:

- editorial typography and generous white space
- project-first presentation
- restrained colour palette
- factual, concise copy instead of inflated marketing language
- case-study presentation for individual projects
- no fabricated testimonials or performance statistics
- no unnecessary badges, gradients or card-heavy UI
- responsive layouts for desktop, tablet and mobile

## Structure

```text
src/
├── components/
│   ├── Navbar.jsx
│   ├── Hero.jsx
│   ├── About.jsx
│   ├── Projects.jsx
│   ├── ProjectCard.jsx
│   ├── ProjectDetail.jsx
│   ├── Services.jsx
│   ├── Process.jsx
│   ├── Tools.jsx
│   ├── Drawings.jsx
│   ├── CTA.jsx
│   ├── Contact.jsx
│   └── Footer.jsx
├── data/
│   └── projects.js
├── App.jsx
├── main.jsx
└── index.css
```

## Run locally

```bash
npm install
npm run dev
```

Production build:

```bash
npm run build
```

## Before publishing

Replace the sample architect name, email, phone/WhatsApp number, project information and portfolio images with verified information belonging to the actual designer.

The contact form currently prepares an email using the visitor's default mail client. For a production website, replace this with the designer's preferred form endpoint or backend when available.
