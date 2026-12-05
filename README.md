# Karthik Ramesh — Portfolio

Personal portfolio for freelance backend and cloud work. One page of warm pastel sections that change colour as you scroll, outlined display type that fills in, a paint-brush cursor, a side section menu, and a full-screen case study for each project with an animated architecture diagram that traces each request step by step.

**Live:** [karthik-ramesh.dev](https://karthik-ramesh.dev/)

## Stack

- [Vite](https://vite.dev/) + [React](https://react.dev/), plain CSS, no UI kit
- Canvas 2D for the paint-brush cursor, SVG for the architecture diagrams
- [Lenis](https://lenis.darkroom.engineering/) for smooth scrolling (scrollbars hidden)
- Fonts: Familjen Grotesk, Krona One and JetBrains Mono from Google Fonts

## Getting started

```bash
npm install
npm run dev      # start dev server
npm run build    # production build to dist/
npm run preview  # preview the production build locally
npm run lint     # oxlint
```

## Project structure

```
src/
  App.jsx            the page: sections, header, side menu, section colours
  content.js         profile, services and every project's case study (text, request traces, terminal lines)
  hooks.js           Lenis smooth scroll, local time, hash routing for case studies (#work/<slug>), reduced motion, reveals
  components/
    PaintCursor.jsx    dot cursor and round brush; floods the section at 70% coverage; off on touch,
                       for reduced motion and while scrolling
    CaseStudyPanel.jsx full-screen project panel with Close, Next and request traces
    SystemDiagram.jsx  animated architecture diagrams with numbered steps
    Terminal.jsx       terminal block that types its lines
  styles/
    site.css           page styles
    components.css     diagram, terminal and panel styles
public/
  resume.pdf         linked from the footer
  work/              screenshots of the front-end projects
```

To change copy or add a project, edit `src/content.js`. A new project needs a diagram entry in `SystemDiagram.jsx`.

## Deployment

Static site, deployed on [Netlify](https://www.netlify.com/). Build command `npm run build`, publish directory `dist`.
