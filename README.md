# ConvoHub — Case Study Portfolio

A beautiful, responsive portfolio website presenting the ConvoHub case study. Built with Vite + React, Tailwind CSS, shadcn-style UI primitives, and Framer Motion.

## Tech Stack
- React 18 + Vite
- Tailwind CSS 3
- Framer Motion
- Google Fonts: Inter, Poppins

## Get Started

1) Install dependencies
```bash
npm install
```

2) Run the dev server
```bash
npm run dev
```
Vite will print a local URL (usually http://localhost:5173). Open it in your browser.

3) Build for production
```bash
npm run build && npm run preview
```

## Project Structure
```
ConvoHub - CaseStudy/
├─ index.html
├─ package.json
├─ postcss.config.js
├─ tailwind.config.js
├─ vite.config.js
├─ src/
│  ├─ index.css               # Tailwind entry + base tokens
│  ├─ main.jsx                # App bootstrap
│  ├─ App.jsx                 # Page composition
│  ├─ content/
│  │  └─ caseStudy.js         # Edit your case study content here
│  ├─ components/             # shadcn-like UI primitives
│  │  ├─ Badge.jsx
│  │  ├─ Button.jsx
│  │  ├─ Card.jsx
│  │  ├─ Container.jsx
│  │  ├─ Icon.jsx
│  │  └─ SectionHeading.jsx
│  └─ sections/               # Page sections
│     ├─ Background.jsx
│     ├─ Closing.jsx
│     ├─ Features.jsx
│     ├─ Goals.jsx
│     ├─ Hero.jsx
│     ├─ Research.jsx
│     ├─ Tradeoffs.jsx
│     └─ Vision.jsx
```

## Customize Content
Update `src/content/caseStudy.js`. All sections pull from this JSON-like object. Replace the placeholder copy with your own case study text.

## Design Notes
- Tailwind config includes a `brand` color scale and a radial `hero-gradient` background.
- Components emulate shadcn/ui feel (glass surfaces, soft borders, rounded corners).
- Framer Motion adds subtle entrance animations.

## Deploy
- Vercel: import the repo, framework preset: Vite. Build command `npm run build`, output `dist`.
- Netlify: set build `npm run build`, publish directory `dist`.

## License
MIT — use freely in your portfolio.
