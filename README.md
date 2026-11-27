# Md. Abu Shahriar Sabbir — Personal Portfolio

A clean, responsive portfolio website built with **Next.js (App Router)**, **React**, **TypeScript**, and **Tailwind CSS**, showcasing academic credentials, cybersecurity and digital forensics focus, software engineering projects, undergraduate thesis research, and entrepreneurial leadership.

## Tech Stack

- **Framework:** Next.js 14 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS
- **Icons:** Lucide React
- **SEO:** Next.js Metadata API, `sitemap.ts`, `robots.ts`
- **Deployment:** Vercel

## Project Structure

```text
shahriar-sabbir-portfolio/
├── public/
│   ├── images/
│   │   └── profile.jpg          # Formal portrait photograph
│   └── Shahriar_Sabbir_CV.pdf   # Downloadable CV PDF
├── src/
│   ├── app/
│   │   ├── globals.css          # Tailwind base styles & smooth scroll
│   │   ├── icon.svg             # Custom monogram favicon
│   │   ├── layout.tsx           # Root layout, fonts & SEO metadata
│   │   ├── page.tsx             # Main portfolio page assembly
│   │   ├── robots.ts            # Search engine crawl rules
│   │   └── sitemap.ts           # Dynamic XML sitemap
│   ├── components/
│   │   ├── AboutAndEducation.tsx
│   │   ├── ContactAndFooter.tsx
│   │   ├── Hero.tsx
│   │   ├── Navbar.tsx
│   │   ├── Projects.tsx
│   │   ├── ResearchAndExperience.tsx
│   │   ├── SectionHeading.tsx
│   │   └── Skills.tsx
│   └── data/
│       └── portfolio.ts         # Centralized content & project data
├── .gitignore
├── next.config.mjs
├── package.json
├── postcss.config.mjs
├── tailwind.config.ts
└── tsconfig.json
```

## Local Development

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Run the development server:**
   ```bash
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000) in your browser.

3. **Run a production build check:**
   ```bash
   npm run build
   ```

## GitHub & Vercel Deployment

1. Create a new repository named `shahriar-sabbir-portfolio` on GitHub (`https://github.com/shahriarsabbirswe`).
2. Initialize Git and push the project:
   ```bash
   git init
   git add .
   git commit -m "Initial portfolio implementation"
   git branch -M main
   git remote add origin https://github.com/shahriarsabbirswe/shahriar-sabbir-portfolio.git
   git push -u origin main
   ```
3. Log in to [Vercel](https://vercel.com) with your GitHub account, click **Add New → Project**, import `shahriar-sabbir-portfolio`, and click **Deploy**.
4. Once deployed, optionally set `NEXT_PUBLIC_SITE_URL` in Vercel's Environment Variables to match your final `.vercel.app` or custom domain URL for canonical SEO tags.

## Updating Portfolio Content

- **Text, Projects, Skills, Links, Research:** Edit `src/data/portfolio.ts`.
- **CV File:** Replace `public/Shahriar_Sabbir_CV.pdf` with your latest CV PDF.
- **Profile Photograph:** Replace `public/images/profile.jpg`.
