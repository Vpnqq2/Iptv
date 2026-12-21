# VPN Servers — GitHub Pages

A responsive static server directory. It reads `services.json` from the same published folder and expects the workflow output format:

```json
[{"name":"Germany 1","config":"vless://...","countryCode":"de"}]
```

## Install in your existing repository

Copy `index.html`, `last-updated.txt`, `.nojekyll`, and the `assets/` folder into the **root of the same repository** that contains `services.json` and `.github/workflows/`. Do not place the site in a subfolder when Pages publishes `/ (root)`.

Expected layout:

```text
repository/
├── index.html
├── last-updated.txt
├── services.json
├── assets/app.js
├── assets/styles.css
├── assets/favicon.svg
└── .github/workflows/...
```

## Enable GitHub Pages

1. Open repository **Settings → Pages**.
2. Under Build and deployment, choose **Deploy from a branch**.
3. Select branch `main` and folder `/ (root)`, then Save.
4. Wait for the Pages deployment to finish. A custom domain can be configured in the same page.

## Connect the update timestamp to your existing workflow

The page reads `last-updated.txt` from the published root. In your existing **Record successful update time** step, keep the existing `.github/server-update-last-success.txt` line and add:

```bash
date -u +"%Y-%m-%dT%H:%M:%SZ" > last-updated.txt
```

In **Commit changes**, change the `git add` line to include both timestamp files:

```bash
git add services.json last-updated.txt .github/server-update-last-success.txt
```

The `.github` timestamp remains necessary for the workflow's 48-hour schedule guard.

## Notes

- GitHub Actions is responsible for collecting/testing servers and updating `services.json`; the website only displays the published data.
- The site parses protocol, host, port and transport from each URI. It does not test server connectivity from visitors' browsers.
- Server availability can change at any time. An automated successful check is not a guarantee of ongoing availability or privacy.
- Never put GitHub tokens or private credentials in frontend files.
