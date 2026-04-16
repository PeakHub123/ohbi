# One Health Biotherapeutics Initiative (OHBI)

Academic website for the One Health Biotherapeutics Initiative — advancing research in gene preservation, cloning, longevity, anti-aging, immunotherapy, and autologous cellular/gene therapies across veterinary and human medicine.

Built as a fully static site (plain HTML/CSS/JS), deployable to GitHub Pages with zero build step.

## Deploying to GitHub Pages

1. Push this repository to GitHub:
   ```bash
   git init
   git add .
   git commit -m "Initial OHBI site"
   git remote add origin https://github.com/<your-username>/<repo-name>.git
   git push -u origin main
   ```
2. In your GitHub repository → **Settings** → **Pages** → Source: `main` branch, root (`/`) folder → Save.
3. Your site will be live at `https://<your-username>.github.io/<repo-name>/` within ~1 minute.

## Before Publishing

- Search and replace `username.github.io/ohbi` in `robots.txt` and `sitemap.xml` with your real GitHub Pages URL.
- Replace `info@onehealthbio.org` in `contact.html` with your real contact email.
- Review all scientific copy on research pages — content is accurate at a general academic level but should be reviewed by a subject-matter expert before publication.
- Replace `TODO` DOI placeholders in reference sections with real verified DOIs.
- If you have a custom domain, create a `CNAME` file containing your domain name (e.g., `www.onehealthbio.org`).

## File Structure

```
├── index.html              Home
├── about.html              About / Mission
├── ethics.html             Ethics & Responsible Research
├── contact.html            Contact
├── 404.html                Custom error page
├── research/
│   ├── index.html          Research overview
│   ├── gene-preservation.html
│   ├── cloning.html
│   ├── longevity.html
│   ├── anti-aging.html
│   ├── immunotherapy.html
│   └── autologous-therapies.html
├── assets/
│   ├── css/               base.css · components.css · pages.css
│   ├── js/                theme.js · nav.js
│   └── svg/               SVG icons and logo
├── .nojekyll              Disables Jekyll processing on GitHub Pages
├── robots.txt
└── sitemap.xml
```
