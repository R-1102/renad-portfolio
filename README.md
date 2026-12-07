# Renad Alhazmi | Portfolio

My personal software engineering portfolio, showcasing my professional experience, selected projects, technical skills, education, and achievements.

Built with Angular and TypeScript as part of my ongoing web development learning journey.

## Features

- English and Arabic content with RTL support
- Responsive layouts and light/dark themes
- Selected projects and interactive project case studies
- Technical skills organized by professional experience, applied knowledge, and ongoing learning
- Education, honors, and professional credentials
- Keyboard navigation and a command palette
- Professional contact links

## Tech Stack

Angular 22 · TypeScript · SCSS · Angular Signals · HTML · CSS

## Getting Started

Use Node.js 24.15.0 or a compatible newer release within the 24.x series.

```bash
npm ci
npm start
```

Open `http://localhost:4200`.

### Production Build

```bash
npm run build
```

The static build output is expected in `dist/portfolio/browser`.

## Project Structure

```text
src/
├── app/
│   ├── content/       # Profile data and bilingual content
│   ├── core/          # Theme, language and UI state
│   ├── shared/        # Shared components and directives
│   └── sections/      # Portfolio sections and project case studies
├── index.html         # Page metadata
└── styles.scss        # Global styles and design tokens
public/               # Public assets, logos and certificate images
```

## Updating Content

- `src/app/content/profile.ts` — profile links, project metadata, skills and credentials.
- `src/app/content/en.ts` — English content.
- `src/app/content/ar.ts` — Arabic content.
- `src/app/content/types.ts` — shared content models.

## Deployment

The project can be deployed to Vercel using the Angular framework preset.

- Install command: `npm ci`
- Build command: `npm run build`
- Output directory: `dist/portfolio/browser`

## Connect

- GitHub: [R-1102](https://github.com/R-1102)

---

Built with Angular, TypeScript, curiosity, and coffee.
