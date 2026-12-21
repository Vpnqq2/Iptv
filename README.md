# Freev2ray Server

A responsive static server directory for GitHub Pages.

## Publish
1. Copy the contents of this folder to the root of the GitHub Pages repository (same level as `services.json`).
2. Keep `services.json` and `last-updated.txt` in that same root directory. The workflow should commit both files there.
3. In repository Settings → Pages, choose **Deploy from a branch**, select `main` and `/ (root)`.

The site reads `./services.json` and `./last-updated.txt` at runtime. No build step is required.

## Features
- Mobile slide-out navigation and desktop sidebar
- Search by country, server name, or host
- Protocol and country filters
- Copy individual configurations
- Reads live counts from `services.json`
- Responsive layout and custom logo

The page does not invent server counts. If the feed is missing or invalid, it displays a clear error.

## AdSense checklist
1. Edit `ads.js`: set `PUB_ID` and your ad unit IDs (`data-slot`).
2. Put `ads.txt` (with your real pub ID) at the domain root.
3. Replace `your-email@example.com` in `contact.html`.
4. Use a custom domain; AdSense generally does not approve github.io subpaths.
5. Update the `BASE` URL in `sitemap.xml`, `robots.txt` and canonical tags if your address differs.
