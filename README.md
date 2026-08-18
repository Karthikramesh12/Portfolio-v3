# Karthik Ramesh — Portfolio

Personal portfolio site. Built as a full React + Three.js rebuild of an older static HTML portfolio, with a persistent scroll-parallax 3D globe (real country outlines, home-location marker), scroll-triggered reveal animations, and a working contact form.

**Live:** [karthikramesh.netlify.app](https://karthikramesh.netlify.app/)

## Stack

- [Vite](https://vite.dev/) + [React](https://react.dev/)
- [Tailwind CSS v4](https://tailwindcss.com/) — theme tokens defined in `src/index.css`
- [Framer Motion](https://motion.dev/) — hero and UI animations
- [GSAP](https://gsap.com/) + ScrollTrigger — scroll-reveal animations (`src/lib/useReveal.js`)
- [Lenis](https://lenis.darkroom.engineering/) — smooth scrolling
- [Three.js](https://threejs.org/) via [React Three Fiber](https://r3f.docs.pmnd.rs/) + [drei](https://github.com/pmndrs/drei) — the background globe
- [world-atlas](https://github.com/topojson/world-atlas) + [topojson-client](https://github.com/topojson/topojson-client) — real country border data for the globe
- [Web3Forms](https://web3forms.com/) — contact form backend (no server needed)

## Getting started

```bash
npm install
npm run dev      # start dev server
npm run build    # production build → dist/
npm run preview  # preview the production build locally
```

## Project structure

```
src/
  components/    UI sections (Hero, About, Skills, Work, Experience, Contact, Nav, Footer)
                 + BackgroundScene.jsx (the 3D globe, mounted once, fixed behind all content)
  lib/           useLenis (smooth scroll), useReveal (GSAP scroll reveals)
  assets/        profile photo, favicon source
```

Page content (bio, project descriptions, skills, timeline) is hardcoded directly in the relevant component files under `src/components/` — there's no CMS or data layer.

## Deployment

Static site, deployed on [Netlify](https://www.netlify.com/). Build command `npm run build`, publish directory `dist`.
