# Elarumi CMS and publishing guide

## CMS provider

This repository is configured for Pages CMS: https://app.pagescms.org/

1. Sign in using the GitHub account that owns or has write access to `ItsElarumi/ItsElarumi`.
2. Authorise the Pages CMS GitHub App for this repository.
3. Select repository `ItsElarumi/ItsElarumi` and branch `main`.
4. The root `.pages.yml` defines editable website pages, technical SEO files, the media area and an article collection.
5. Save edits to GitHub. Changes under `site/**` trigger the existing GitHub Pages deployment workflow.

The CMS is Git-backed. GitHub remains the source of truth; Pages CMS is the editing interface. It does not require a separate database.

## What can be edited

- Homepage and all five project pages
- Privacy notice
- Sitemap and robots.txt
- New structured Markdown articles under `site/blog/articles/` (title, description, date, category, publish toggle and rich-text body)
- Uploaded site media under `site/media/`

The existing pages are exposed as HTML source editors to avoid silently converting the hand-built website into a different content system. Keep existing structural markup, shared CSS and shared JavaScript references intact when editing.

## Publishing articles

Create an article in the **Blog and news articles** collection. Pages CMS provides fields for title, description, publication date, category, article body and a **Publish this article** toggle. Use a lowercase hyphenated filename/slug.

- Leave **Publish this article** off while drafting.
- Turn it on when the article is ready to appear publicly.
- Save the article to GitHub. The deployment workflow converts published Markdown articles into styled HTML pages, rebuilds the blog index at `/blog/` and refreshes the blog URLs in the sitemap.
- Turning the publish toggle off removes that article from the generated public blog and sitemap on the next deployment.

The generated article pages receive unique title, description, canonical, Open Graph and Twitter/X metadata. Review the rendered page after deployment before sharing it. The source article remains in `site/blog/articles/`; generated HTML is created during deployment and should not be edited directly.

## Google and search integrations

- GA4 Measurement ID: `G-49C5FVLMWH` — loaded by the shared site script only after analytics consent.
- Google Search Console verification meta tag remains in the homepage head.
- Sitemap: `https://itselarumi.github.io/ItsElarumi/sitemap.xml`
- Robots: `https://itselarumi.github.io/ItsElarumi/robots.txt`
- Google Tag Manager container `GTM-NCLB9RN2` is **not installed**. Do not add it alongside the current direct GA4 integration unless the tracking architecture is deliberately migrated; loading both can cause duplicate events.
- Do not remove or duplicate the existing GA4 script loader or Search Console verification tag.

## SEO checklist for every new page/article

- Unique descriptive `<title>` (normally 50–60 characters where practical)
- Meta description that accurately summarises the page
- One canonical URL pointing to the preferred public URL
- Open Graph title, description, type and URL
- Twitter/X card metadata
- Social image only when an appropriate, rights-cleared image exists
- Relevant, accurate Schema.org JSON-LD; never invent reviews, ratings or facts
- Correct internal links and descriptive headings
- Add the final public URL to `site/sitemap.xml`
- Keep `robots.txt` sitemap URL correct
- Check the deployed page source and Google Search Console URL Inspection after deployment

## Deployment and access

The existing GitHub Actions workflow deploys the `site/` directory to GitHub Pages on pushes to `main`. The CMS does not bypass GitHub permissions: grant access only to trusted editors. Do not place passwords, API keys, private tokens or other secrets in CMS content or website files.
