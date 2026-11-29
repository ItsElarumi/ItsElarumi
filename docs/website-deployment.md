# Website Deployment Guide

The Elarumi website is a static site in the `site/` directory. It uses plain HTML, CSS and JavaScript and has no build step or package installation.

## Automatic deployment

The workflow at `.github/workflows/deploy-site.yml` deploys the contents of `site/` to GitHub Pages when changes are pushed to `main`, or when the workflow is manually started.

## One-time GitHub Pages setup

1. Open the [repository settings](https://github.com/ItsElarumi/ItsElarumi/settings/pages).
2. Find **Build and deployment**.
3. Set **Source** to **GitHub Actions**.
4. Save if GitHub presents a save control.
5. Open the [Actions tab](https://github.com/ItsElarumi/ItsElarumi/actions).
6. Select **Deploy Elarumi Website** and check the latest run.
7. When deployment succeeds, open the published URL shown by the workflow.

The expected project-site address for this repository is:

`https://itselarumi.github.io/ItsElarumi/`

GitHub Pages must be enabled for the repository before that address will serve the site. A successful Git commit alone does not mean the website is live.

## Updating the site

Edit files under `site/` and push the changes to `main`. The workflow will deploy the updated site automatically.

- Homepage: `site/index.html`
- Shared styling: `site/assets/css/styles.css`
- Navigation and project filtering: `site/assets/js/site.js`
- Project pages: `site/projects/`
- Site icon: `site/assets/favicon.svg`
- Not-found page: `site/404.html`

## Local preview

You can preview the site without installing a framework. From the repository root, run a local static server with Python:

```bash
python -m http.server 8000 --directory site
```

Then open `http://localhost:8000`.

## Troubleshooting

- If the workflow cannot deploy, check that Pages is enabled and its source is set to **GitHub Actions**.
- Check the Actions run logs for permission or deployment errors.
- If the site deploys but assets are missing, verify that links use paths relative to the current page.
- Allow a short time for the first deployment and CDN cache to update.
- Do not put private API keys or credentials in this static website. Browser-delivered code is public.
