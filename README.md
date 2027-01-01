# Rishabh Raj - Portfolio

Personal developer portfolio showcasing 2 years of full stack, backend, and Generative AI engineering experience. Built with **React 18** and a custom responsive CSS design system.

## Highlights

- **Single source of truth** - all profile, experience, project, skills, and education data live in `src/data/portfolioData.js`.
- **Recruiter-focused positioning** - highlights impact metrics, hospitality SaaS backend engineering, multi-gateway payment integrations (Adyen, FreedomPay, Shift4), Redis/Bull queues, and GenAI/LLM work.
- **Interactive & accessible** - scroll-spy glass navbar, mobile drawer, project category filters, accessible project detail modal, copy-email action, and reduced-motion friendly scroll reveals.
- **Working contact form** - works out of the box with a pre-filled `mailto:` fallback, or connect directly to [Formspree](https://formspree.io) via `REACT_APP_FORMSPREE_URL`.
- **Zero icon CDN dependency** - crisp inline SVG icons.
- **SEO & deploy ready** - Open Graph metadata, Twitter cards, custom SVG favicon, `robots.txt`, plus configs for Render, Vercel, and Netlify.

## Updating the Downloadable Resume

The latest resume (`Rishabh_Raj.pdf`) is already bundled in both `src/components/images/Rishabh_Raj.pdf` (used by the download buttons) and `public/Rishabh_Raj.pdf` (served directly at `/Rishabh_Raj.pdf`). To update it later:

```bash
cp /path/to/new/Rishabh_Raj.pdf src/components/images/Rishabh_Raj.pdf
cp /path/to/new/Rishabh_Raj.pdf public/Rishabh_Raj.pdf
```

## Local Development

```bash
npm install
npm start
```

## Production Build

```bash
npm run build
```

This creates an optimized static bundle in `build/`.

## Deployment

- **Render** (current host - `rishabh-portfolio.onrender.com`): Connect the repository and Render will auto-detect `render.yaml`.
- **Vercel**: Import the repo (`vercel.json` is pre-configured).
- **Netlify**: Import the repo (`netlify.toml` is pre-configured).

### Optional Contact Form Endpoint

To submit messages directly without opening an email client:

1. Create a free form at Formspree and copy the endpoint URL.
2. Add it to your host's environment variables (or a local `.env` file):
   ```env
   REACT_APP_FORMSPREE_URL=https://formspree.io/f/your_form_id
   ```
3. Redeploy.
