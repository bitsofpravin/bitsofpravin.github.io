# bitsofpravin.com

Source for **https://bitsofpravin.com**.

## V1 stack

Plain HTML + CSS + a tiny amount of JavaScript.

Why:
- zero framework dependencies
- extremely fast
- easy to understand and edit
- ideal for Azure Static Web Apps
- we can add Astro/Next or a CMS later if the site actually needs it

## Files

- `index.html` — homepage
- `styles.css` — site design
- `script.js` — mobile menu + current year
- `staticwebapp.config.json` — Azure Static Web Apps routing/security headers

## Run locally

You can simply open `index.html` in a browser.

Or, if Python is installed:

```bash
python -m http.server 8000
```

Then visit:

```text
http://localhost:8000
```

## Suggested GitHub repository name

`bitsofpravin-site`

## Azure Static Web Apps settings

When creating the Static Web App:

- Source: GitHub
- Branch: `main`
- Build preset: Custom
- App location: `./`
- API location: leave empty
- Output location: `./`
- Plan: Free

Because this V1 is plain static files, there is no application build command required.

## Domain cutover

Do NOT change the GoDaddy DNS until the Azure-generated URL is working correctly.

Then add:
- `www.bitsofpravin.com` as a custom domain in Azure Static Web Apps
- the DNS record Azure tells you to create in GoDaddy
- optionally configure the apex/root `bitsofpravin.com` after `www` is validated

Azure will provision SSL/TLS for the custom domain.
