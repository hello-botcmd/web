# VLR NETWORK website

A responsive, single-page community website built with plain HTML, CSS and JavaScript.

## Run locally
Open `index.html` in a browser, or run a local static server:
```bash
python -m http.server 8000
```
Then visit http://localhost:8000

## Before publishing
1. Edit `config.js` and replace all `https://t.me/your_...` placeholder links with your official Telegram links.
2. Replace the placeholder staff roles/links in `index.html` with real names and public profiles.
3. Update the announcements in `index.html`.
4. Set `memberCount` in `config.js` to a verified count, or leave it `null`.
5. Replace the example email address in `config.js`.
6. Add your real premium plan, benefits and pricing before accepting payments.

## Deploy
Upload the files to any static hosting provider (for example, Vercel, Netlify or GitHub Pages). No build step or wallet connection is required.

## Notes
- No wallet connection, payment processing or user account system is included.
- Premium is an informational section with a Telegram CTA.
- Do not publish private bot tokens, API hashes, database URIs or other credentials in frontend files.
