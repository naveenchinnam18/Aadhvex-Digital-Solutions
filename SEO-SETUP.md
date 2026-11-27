
# SEO Setup – Aadhvex Digital Solutions

## Primary Website
https://aadhvex-digital-solutions.onrender.com/

## SEO Configuration

- Primary domain: Render
- Sitemap: /sitemap.xml
- Robots: /robots.txt
- Canonical URLs: Render domain
- Search engine indexing: Enabled for public pages
- Page-specific titles and descriptions: Enabled

## Sitemap

All public website pages are listed in:

public/sitemap.xml

The sitemap must contain only URLs using:

https://aadhvex-digital-solutions.onrender.com/

## Robots.txt

Location:

public/robots.txt

Contents:

User-agent: *
Allow: /

Sitemap: https://aadhvex-digital-solutions.onrender.com/sitemap.xml

## Canonical URLs

Every public page must have its own canonical URL.

Examples:

- https://aadhvex-digital-solutions.onrender.com/
- https://aadhvex-digital-solutions.onrender.com/services
- https://aadhvex-digital-solutions.onrender.com/offline-systems
- https://aadhvex-digital-solutions.onrender.com/digital-marketing
- https://aadhvex-digital-solutions.onrender.com/about
- https://aadhvex-digital-solutions.onrender.com/contact
- https://aadhvex-digital-solutions.onrender.com/privacy
- https://aadhvex-digital-solutions.onrender.com/terms

## Indexing Rules

Public pages should use:

index, follow

The NotFound page should use:

noindex, follow

Do not apply noindex to public website pages.

## Deployment

After updating SEO files:

1. Commit changes to GitHub.
2. Push to the main branch.
3. Wait for Render deployment.
4. Verify sitemap.xml and robots.txt.
5. Test each page using Google Search Console.
6. Request indexing after the Live Test allows indexing.

## Important

SEO changes do not guarantee immediate indexing or rankings.

Google decides when to crawl and index pages.
