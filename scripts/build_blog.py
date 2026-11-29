#!/usr/bin/env python3
"""Build the Elarumi static blog from Pages CMS Markdown articles."""
from datetime import date, datetime
from html import escape
from pathlib import Path
import re
import xml.etree.ElementTree as ET

import markdown
import yaml

ROOT = Path(__file__).resolve().parents[1]
SITE = ROOT / "site"
ARTICLES = SITE / "blog" / "articles"
BLOG = SITE / "blog"
BASE = "https://itselarumi.github.io/ItsElarumi"
NS = "http://www.sitemaps.org/schemas/sitemap/0.9"
ET.register_namespace("", NS)


def slugify(value: str) -> str:
    value = value.lower().strip()
    value = re.sub(r"[^a-z0-9]+", "-", value)
    return value.strip("-")


def read_article(path: Path):
    raw = path.read_text(encoding="utf-8")
    if not raw.startswith("---"):
        raise ValueError(f"{path}: missing YAML frontmatter")
    parts = raw.split("---", 2)
    if len(parts) != 3:
        raise ValueError(f"{path}: malformed YAML frontmatter")
    meta = yaml.safe_load(parts[1]) or {}
    body = parts[2].strip()
    for key in ("title", "description", "date"):
        if not meta.get(key):
            raise ValueError(f"{path}: missing required field '{key}'")
    slug = slugify(path.stem)
    if not slug:
        raise ValueError(f"{path}: filename must produce a URL-safe slug")
    return {
        "slug": slug,
        "title": str(meta["title"]).strip(),
        "description": str(meta["description"]).strip(),
        "date": str(meta["date"])[:10],
        "category": str(meta.get("category") or "Updates").strip(),
        "published": meta.get("published") is True,
        "body": markdown.markdown(body, extensions=["extra", "sane_lists"]),
    }


def shell(title: str, description: str, canonical: str, content: str, blog_root: str) -> str:
    safe_title = escape(title)
    safe_description = escape(description)
    return f"""<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width,initial-scale=1">
  <meta name="theme-color" content="#090b18">
  <meta name="description" content="{safe_description}">
  <link rel="canonical" href="{escape(canonical, quote=True)}">
  <meta name="robots" content="index,follow,max-image-preview:large">
  <meta property="og:locale" content="en_GB">
  <meta property="og:site_name" content="Elarumi">
  <meta property="og:title" content="{safe_title}">
  <meta property="og:description" content="{safe_description}">
  <meta property="og:type" content="article">
  <meta property="og:url" content="{escape(canonical, quote=True)}">
  <meta name="twitter:card" content="summary">
  <meta name="twitter:title" content="{safe_title}">
  <meta name="twitter:description" content="{safe_description}">
  <link rel="icon" href="{blog_root}assets/favicon.svg" type="image/svg+xml">
  <link rel="stylesheet" href="{blog_root}assets/css/styles.css">
  <title>{safe_title} | Elarumi</title>
</head>
<body>
  <header class="site-header">
    <a class="brand" href="{blog_root}"><span class="brand-mark">E</span><span>ELARUMI<span class="brand-dot">.</span></span></a>
    <nav class="main-nav" aria-label="Main navigation">
      <a href="{blog_root}">Home</a><a href="{blog_root}#projects">Projects</a><a href="{blog_root}blog/">Blog</a>
    </nav>
    <a class="nav-cta" href="https://github.com/ItsElarumi" target="_blank" rel="noopener noreferrer">GitHub <span>↗</span></a>
  </header>
  <main class="section-wrap">
    {content}
  </main>
  <footer class="site-footer"><div class="section-wrap footer-inner">
    <a class="brand" href="{blog_root}"><span class="brand-mark">E</span><span>ELARUMI<span class="brand-dot">.</span></span></a>
    <span class="footer-motto">BEYOND THE GAME. BEYOND EXPECTATIONS.</span>
    <div class="footer-meta"><a href="{blog_root}blog/">All articles ↗</a><span>© {date.today().year} ELARUMI</span></div>
  </div></footer>
  <script src="{blog_root}assets/js/site.js"></script>
</body>
</html>
"""


def main():
    BLOG.mkdir(parents=True, exist_ok=True)
    articles = []
    for path in sorted(ARTICLES.glob("*.md")):
        article = read_article(path)
        if article["published"]:
            articles.append(article)
    articles.sort(key=lambda item: (item["date"], item["title"].lower()), reverse=True)

    # Remove previously generated article pages so unpublishing/deleting works.
    for old in BLOG.glob("*.html"):
        if old.name != "index.html":
            old.unlink()

    cards = []
    for article in articles:
        url = f"{BASE}/blog/{article['slug']}.html"
        card = f"""<a class="project-card" href="{article['slug']}.html">
  <div class="card-top"><span>{escape(article['category'].upper())}</span><span class="card-arrow">↗</span></div>
  <h3>{escape(article['title'])}</h3>
  <p>{escape(article['description'])}</p>
  <div class="card-footer"><span>{escape(article['date'])}</span><span>Read article ↗</span></div>
</a>"""
        cards.append(card)
        article_content = f"""<section class="page-hero">
  <div class="breadcrumbs"><a href="../">Home</a> / <a href="index.html">Blog</a> / {escape(article['title'])}</div>
  <div class="eyebrow">{escape(article['category'].upper())} · {escape(article['date'])}</div>
  <h1>{escape(article['title'])}</h1>
  <p>{escape(article['description'])}</p>
</section>
<section class="page-content">
  <article class="content-main">{article['body']}<p><a class="back-link" href="index.html">← Back to all articles</a></p></article>
  <aside class="info-panel"><h3>ELARUMI JOURNAL</h3>
    <div class="info-row"><span>PUBLISHED</span><strong>{escape(article['date'])}</strong></div>
    <div class="info-row"><span>CATEGORY</span><strong>{escape(article['category'])}</strong></div>
    <div class="info-row"><span>CREATOR</span><strong>Elarumi</strong></div>
  </aside>
</section>"""
        html = shell(article["title"], article["description"], url, article_content, "../")
        (BLOG / f"{article['slug']}.html").write_text(html, encoding="utf-8")

    listing = f"""<section class="page-hero">
  <div class="breadcrumbs"><a href="../">Home</a> / Blog</div>
  <div class="eyebrow">ELARUMI · ARTICLES & UPDATES</div>
  <h1>Ideas in <span class="gradient-text">motion.</span></h1>
  <p>Articles, project updates, research notes and ideas from Elarumi.</p>
</section>
<section class="section-block">
  <div class="section-heading"><div><h2>Latest <span class="gradient-text">writing.</span></h2><p>{len(articles)} published article(s)</p></div></div>
  <div class="project-grid">{''.join(cards) if cards else '<p class="large-copy">No articles have been published yet. Check back soon.</p>'}</div>
  <p><a class="back-link" href="../">← Back to Elarumi home</a></p>
</section>"""
    index_html = shell("Blog and Articles", "Articles, project updates, research notes and ideas from Elarumi.", f"{BASE}/blog/", listing, "../")
    (BLOG / "index.html").write_text(index_html, encoding="utf-8")

    sitemap_path = SITE / "sitemap.xml"
    tree = ET.parse(sitemap_path)
    root = tree.getroot()
    # Rebuild the generated blog URL set on every deployment.
    for node in list(root):
        loc = node.find(f"{{{NS}}}loc")
        if loc is not None and loc.text and "/blog/" in loc.text:
            root.remove(node)
    entries = [(f"{BASE}/blog/", date.today().isoformat())]
    entries.extend((f"{BASE}/blog/{a['slug']}.html", a["date"]) for a in articles)
    for url, modified in entries:
        node = ET.SubElement(root, f"{{{NS}}}url")
        ET.SubElement(node, f"{{{NS}}}loc").text = url
        ET.SubElement(node, f"{{{NS}}}lastmod").text = modified
        ET.SubElement(node, f"{{{NS}}}changefreq").text = "monthly"
        ET.SubElement(node, f"{{{NS}}}priority").text = "0.6"
    tree.write(sitemap_path, encoding="utf-8", xml_declaration=True)

    # Markdown files are CMS source, not public website content. Remove them
    # from the deployment workspace after every article has been processed.
    # This only changes the Actions checkout/artifact, never the Git repository.
    for source_path in ARTICLES.glob("*.md"):
        source_path.unlink()

    print(f"Built blog index and {len(articles)} published article(s).")


if __name__ == "__main__":
    main()
