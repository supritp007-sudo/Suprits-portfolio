# Suprit Ramachandragouda Patil — Personal Portfolio

A modern, dark-themed personal portfolio built with **React**, **Vite**, **Tailwind CSS v4**, **Framer Motion**, and **Lucide React**.

## Features
- **Hero Section**: Introduction, dynamic expertise highlights, interactive Data/ML workspace card, social profile placeholders, and working resume download (`public/Suprit_Patil_Resume.pdf`).
- **About Me**: Academic profile and key information cards (Degree, University, Graduation, CGPA, Location).
- **Technical Skills**: Categorized, progress-free skill badges for Languages, Libraries & Frameworks, Tools, and Core Subjects.
- **Projects**: Detailed cards with bespoke data-analytics/ML SVG visuals, modal inspection (`View Details`), and editable GitHub repository link placeholders.
- **Education & Certifications**: Interactive vertical education timeline and verified credential cards.
- **Contact Section**: Validated contact form with instant email launch / copy support, copyable contact details, and editable LinkedIn/GitHub placeholders.

## Updating Profile & Repository Links
Open `src/data/portfolioData.js` and add your live URLs to:
- `socialLinks.github.url`
- `socialLinks.linkedin.url`
- `projectsData[*].githubUrl`

Optional: add a Formspree endpoint in `contactConfig.formspreeEndpoint` to submit the contact form directly via API.

## Local Development
```bash
npm install
npm run dev
```

## Production Build
```bash
npm run build
npm run preview
```

## Deployment
This repository includes ready-to-use configurations for:
- **Vercel**: `vercel.json` (or `npx vercel --prod`)
- **Netlify**: `netlify.toml` (drag-and-drop `dist/` or connect Git repo)
- **GitHub Pages**: `.github/workflows/deploy.yml` (pushes to `main` build and deploy automatically)
- **Cloudflare Pages**: build command `npm run build`, output directory `dist`
