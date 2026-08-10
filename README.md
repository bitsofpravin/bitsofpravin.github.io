# bitsofpravin.com — V2

Static website for https://bitsofpravin.com, hosted on GitHub Pages.

## V2 includes

- Reworked homepage and positioning
- Proper Notes index
- First full article
- Dedicated Projects page
- Dedicated About page
- Responsive/mobile navigation
- Favicon
- SEO metadata
- robots.txt and sitemap.xml
- Custom 404 page
- CNAME preserved for bitsofpravin.com
- .nojekyll for simple GitHub Pages hosting

## Deploy safely

1. In your `bitsofpravin.github.io` repository, create a backup branch or tag for V1.
2. Replace the current website files with the contents of this ZIP.
3. Commit/push to `main`.
4. GitHub Pages will redeploy automatically.
5. Do NOT change GoDaddy DNS.
6. Keep the included `CNAME` file. It must contain only `bitsofpravin.com`.

## Structure

/
├── index.html
├── about.html
├── projects.html
├── 404.html
├── CNAME
├── .nojekyll
├── robots.txt
├── sitemap.xml
├── assets/
│   ├── favicon.svg
│   ├── styles.css
│   └── script.js
└── notes/
    ├── index.html
    └── databricks-workspace-migration-accelerator.html

## Next improvements

- Add your LinkedIn URL once you want it public on the site
- Add an Open Graph/social sharing image
- Register sitemap in Google Search Console
- Add more notes before introducing a CMS or JavaScript framework
