# Rū Studio

A no-build static photography studio website for GitHub Pages.

## Before publishing

1. In `app.js`, replace `947XXXXXXXXX` with the studio's WhatsApp number in international format, digits only (for example, `94771234567`).
2. In `index.html`, replace the demo phone number `+94 77 000 0000` and `tel:+94770000000`.
3. Replace the sample portfolio images and copy with the studio's own content.

## Publish with GitHub Pages

Push the site to the `main` branch. The workflow in `.github/workflows/pages.yml` deploys the site automatically. In the repository's **Settings → Pages**, select **GitHub Actions** as the build and deployment source if it is not already selected.

The site uses no package manager or build step. Google Fonts and the sample portfolio photos are loaded from their respective public CDNs.
