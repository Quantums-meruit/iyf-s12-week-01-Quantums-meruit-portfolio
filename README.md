# Joseph Kinyanjui — Portfolio

A responsive React portfolio built with React 19, Vite, React Router, and custom CSS.

## Stack
- React + Vite
- React Router (hash routing for GitHub Pages)
- Custom CSS, responsive layouts, and original CSS/SVG artwork
- Formspree-ready contact form with an email-app fallback

## Run locally
```bash
npm install
npm run dev
```

## Contact form delivery
The contact form supports Formspree. To enable direct message delivery:

1. Create a form at [Formspree](https://formspree.io/) and configure it to deliver to **jkinyanjui@gmail.com**.
2. Copy the form endpoint (format: `https://formspree.io/f/xxxxxxxx`).
3. In the GitHub repository, open **Settings → Secrets and variables → Actions → Variables**.
4. Add a repository variable named `VITE_FORMSPREE_ENDPOINT` with the endpoint as its value.
5. Re-run the **Deploy portfolio to GitHub Pages** workflow.

The endpoint is a public form identifier, not a secret. Do not put private credentials in `VITE_*` variables. Until the endpoint is configured, the form opens the visitor's email app with the message pre-filled, so the contact route still works.

## GitHub Pages
The repository includes a GitHub Actions workflow that builds the Vite app and deploys `dist/` to GitHub Pages. In **Settings → Pages**, select **GitHub Actions** as the build and deployment source.

## Accessibility and performance
- Semantic landmarks, skip link, keyboard-visible focus styles, and labelled form controls
- Mobile navigation with an announced expanded state
- Reduced-motion preference support and high-contrast text
- No heavy UI framework, animation package, or runtime image dependency
- Hash-based routes to avoid GitHub Pages deep-link 404s

## Project content
Project descriptions distinguish collaborative work from personal learning exercises. Update the project data in `src/App.jsx` as work evolves.
