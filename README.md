# Ghaith Soltani — Engineering Portfolio

Personal engineering portfolio for **Ghaith Soltani** — Cloud & AI Infrastructure Engineer (DevOps, Platform Engineering, Backend Development).

Built with **React**, **TypeScript**, **Vite**, **Tailwind CSS v4**, **Framer Motion**, and **Lucide Icons**.

## Local Development

```bash
npm install
npm run dev
```

## Production Build & Type Check

```bash
npm run lint
npm run build
npm run preview
```

## Configuration

All personal information, links, skills, projects, and services live in `src/data/`:

- `src/data/profile.ts` — identity, bio, location, availability, education, training, social URLs, Formspree ID
- `src/data/skills.ts` — categorized technical stack
- `src/data/projects.ts` — featured engineering case studies & additional projects
- `src/data/services.ts` — freelance services & engineering workflow
- `src/data/github.ts` — featured repositories & offline fallback snapshot

### Replacing the CV

Overwrite `public/cv.pdf` with your updated PDF. The download buttons automatically serve it as `Ghaith_Soltani_CV.pdf`.

### Enabling the Contact Form (Formspree)

Out of the box (with no Formspree ID set), the contact form validates inputs and opens the visitor's email client with a pre-filled `mailto:` draft — it never fakes a sent message.

To receive submissions directly from the page:
1. Create a free form at [formspree.io](https://formspree.io) and copy its form ID (the segment after `/f/`).
2. Add `VITE_FORMSPREE_ID=<your-id>` as a GitHub Actions repository variable (**Settings → Secrets and variables → Actions → Variables**), or in a local `.env` file (see `.env.example`).

### Verifying Optional Metrics

In `src/data/projects.ts`, the CIS benchmark metric (`36 → 84/100`) on the Linux Server Audit & Hardening Tool has `verified: false` until the before/after audit reports are committed to the repository. Once documented in the repo, flip `verified: true` to display it.

## Deployment to GitHub Pages

### Option A — User Site (`https://ghaithsoltani.github.io/`) — Recommended

1. Create a public GitHub repository named **`ghaithsoltani.github.io`**.
2. Push this project to `main`:
   ```bash
   git init
   git add .
   git commit -m "feat: initial portfolio"
   git branch -M main
   git remote add origin https://github.com/ghaithsoltani/ghaithsoltani.github.io.git
   git push -u origin main
   ```
3. In GitHub, go to **Settings → Pages → Build and deployment** and set **Source** to **GitHub Actions**.
4. The workflow in `.github/workflows/deploy.yml` builds and publishes the site automatically on every push to `main`.

### Option B — Project Site (`https://ghaithsoltani.github.io/<repo-name>/`)

1. Push to any repository (e.g. `portfolio`).
2. Under **Settings → Secrets and variables → Actions → Variables**, add:
   - `VITE_BASE` = `/<repo-name>/`
3. Update canonical / Open Graph URLs in `index.html`, `public/robots.txt`, and `public/sitemap.xml` if needed.

### Custom Domain

1. Add a `public/CNAME` file containing your domain (e.g. `ghaithsoltani.dev`).
2. Keep `VITE_BASE=/`.
3. Configure DNS (`A` / `CNAME` records) and enable HTTPS in **Settings → Pages**.
