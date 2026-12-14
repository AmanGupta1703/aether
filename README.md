# AETHER

A fictional collection of three private architectural retreats in Norway, Greece and Japan. This responsive portfolio includes an interactive gallery, individual retreat views and a client-side enquiry form.

![Fjord House at dusk](public/images/fjord.webp)

## Local development

Use Node.js 22.12 or later and npm.

```sh
npm install
npm run dev
```

Open http://localhost:3000. To type-check the project and generate static files in `dist/`, run `npm run build`. Use `npm run preview` to serve that build.

## Project

- React, TypeScript, Vite, Tailwind CSS, Motion and Lucide
- Local images, DM Sans and Newsreader fonts. Font licenses are in `public/fonts/`.
- Retreat descriptions and gallery captions live in `src/collection.ts`. Styles and responsive breakpoints live in `src/styles.css`.
- The image viewers support swipe gestures and keyboard controls. Escape closes the active dialog. Animations respect reduced motion preferences.
- The enquiry form prepares a draft for the visitor's email app. Replace the fictional recipient in `src/Contact.tsx` before accepting real enquiries.

No backend, database or API keys are needed. The architectural imagery was generated for this fictional collection.
