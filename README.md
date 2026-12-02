# Blackfield Toyota Website Template

This React, TypeScript, and Vite project is a reusable starting point for business websites. This repository is enabled as a GitHub template.

## Create a Website

1. On GitHub, choose **Use this template** > **Create a new repository**. Give the new website its own repository name.
2. Clone your new repository and install dependencies:

	```sh
	git clone https://github.com/<your-account>/<your-new-repository>.git
	cd <your-new-repository>
	npm ci
	```

3. Start the local development server with `npm run dev` (in PowerShell, use `npm.cmd run dev` if script execution is restricted).
4. Replace the sample branding, contact details, services, catalogue, and images before publishing.

Main customization points:

- `src/components/Navigation.tsx`, `Hero.tsx`, and `Footer.tsx` for branding and navigation
- `src/components/Services.tsx`, `Catalogue.tsx`, and `Contact.tsx` for business content
- `src/assets/` for logos and photography
- `src/index.css` and `src/App.css` for colors and styling
- `index.html` for the browser title and page metadata

Check a production build with `npm run build` (in PowerShell, `npm.cmd run build`).

## Deploy From GitHub to Cloudflare Pages

Create a separate Cloudflare Pages project for each new website:

1. In Cloudflare, open **Workers & Pages** > **Create application** > **Pages** > **Connect to Git**.
2. Authorize the Cloudflare Pages GitHub app if prompted, then select the new website repository.
3. Set the production branch to `main`, framework preset to **React (Vite)**, build command to `npm run build`, and output directory to `dist`.
4. Choose **Save and Deploy**.

Cloudflare provides a `*.pages.dev` address. Each push to `main` automatically builds and deploys the latest version. Repeat these steps once for every repository created from this template.
