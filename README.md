# CareerPilot

CareerPilot is a frontend prototype that helps students explore career paths, view suggested skill roadmaps and track their learning milestones.

## Week 2 — AI-Assisted Full Stack Web Development

- Framework: Next.js App Router, React, TypeScript, Tailwind CSS and custom CSS.
- Four routes: Home (`/`), Dashboard (`/dashboard`), About (`/about`), Login (`/login`).
- Core reusable UI components: Navbar, Hero, Card and Footer, in `careerpilot-app/src/components/careerpilot/`.
- Responsive desktop/mobile layout, six predefined careers, client-side search and filtering, interactive progress tracking, demo login form.
- No backend, actual AI recommendation engine or real authentication in Week 2.

## Run locally

From the repository root:

```bash
cd careerpilot-app
npm install
npm run dev
```

Open the URL printed by the terminal (usually http://localhost:3000).

```bash
npm run build
```

## Demo notes

Select a roadmap from the dashboard and mark milestones complete. Progress is saved in the current browser. The login form demonstrates client-side validation only; use a sample email and password of eight or more characters, not actual credentials.

The Figma wireframes cover planned screens for the broader product. Some planned screens and functionality are not yet implemented.

## Asset credits

The study photograph is sourced from [Unsplash](https://images.unsplash.com/photo-1523240795612-9a054b0db644) under its [license](https://unsplash.com/license). Inter and Manrope font files and their SIL Open Font Licenses are included in `careerpilot-app/public/fonts/`.
