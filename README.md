# Aditya Raj Singh — Portfolio

A responsive, single-page developer portfolio built with React, Vite, Tailwind CSS, Framer Motion and Lucide React.

## Requirements

- Node.js 18+ (Node.js is used for local development/build tooling; no Express server is required)
- npm

## Run locally

```bash
npm install
npm run dev
```

Open the local URL printed by Vite (usually http://localhost:5173).

## Build for production

```bash
npm run build
npm run preview
```

The production website is generated in `dist/`. Deploy that folder to Vercel, Netlify or another static host.

## Personalize before publishing

1. Edit `src/data/portfolio.js` and replace placeholder profile, publication, repository and Kaggle links with verified URLs.
2. Add your resume PDF as `public/resume.pdf`.
3. Add a professional portrait as `public/profile.jpg`, then replace the initials placeholder in `src/App.jsx` with an image.
4. Verify publication venue names, author lists and paper links against the official records.
5. Review project descriptions and only claim features/metrics that you can substantiate.

## Backend

No Express or database is needed for this version. If you later need a contact form, use a form service or add a small serverless endpoint.
