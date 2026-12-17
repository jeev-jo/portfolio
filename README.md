# Ajay Jeevan Jose — Portfolio

Personal portfolio: a journey from physics to production AI, with every project opening in a side panel.
Built with Next.js (App Router) + TypeScript and plain CSS. No UI or animation libraries.

## Run locally

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # production build check
```

Needs Node.js 20.9 or newer.

## Edit content

All the text lives in **`data/profile.ts`**: projects, education, skills, certifications, links, the career start date (for the years-of-experience figure), the production project count shown in the hero, and the statement, process and about copy.
Change it there. The components only handle layout.

- **Photos:** the hero uses `public/ajay-hero-2.png`, a cut-out with a transparent background (623 × 1005). If you change its size, update the aspect ratio and the ledge position in `.hx__figure` / `.hx__ledge` in `app/globals.css`. The About section uses `public/ajay-office.jpg`. The link preview is `public/og-photo.jpg` (1200 × 630).
- **Résumé:** replace `public/Ajay_Jeevan_Jose_Resume.pdf`. Keep the file name.
- **Deep link to a project:** `https://your-site/#project-mlr` opens that project's panel on load.

## Deploy to Vercel

1. Push this folder to a GitHub repo:
   ```bash
   git init
   git add .
   git commit -m "Portfolio"
   git branch -M main
   git remote add origin https://github.com/jeev-jo/portfolio.git
   git push -u origin main
   ```
2. On vercel.com, click **Add New → Project** and import the repo.
3. Keep the defaults (Vercel detects Next.js) and click **Deploy**.
4. Optional: set `NEXT_PUBLIC_SITE_URL` to your custom domain, for example `https://ajayjeevan.dev`, so link previews use it.

Every push to `main` redeploys the site automatically.

## Structure

```
app/            layout (fonts, SEO), page, global styles, favicon
components/     Header (floating bar), Hero, Experience (live years count), Statement,
                Journey (My works), ProjectCard, ProjectArt (SVG project diagrams),
                ProjectDrawer, Toolkit (Five things), Process, About (+ résumé),
                Contact (CTA + footer), FitText, Icons, Reveal, useTilt
data/profile.ts all site content
public/         photos and résumé PDF
```
