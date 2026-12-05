# ESL Academy Digital Excellence Platform

A static, bilingual English/Sinhala website for ESL Academy.

## Run locally

Because the site uses Fetch for JSON and ES modules, open it through a local HTTP server rather than by double-clicking HTML files.

```powershell
cd D:\GIT-HUB\esl-academy
python -m http.server 8080
```

Then visit `http://localhost:8080`.

## Technology

- HTML5
- CSS3
- Vanilla JavaScript ES modules
- Bootstrap 5.3 from CDN
- Bootstrap Icons
- Static JSON

The deployed site requires no Node.js backend or database.

## Update contact information

Edit `assets/js/config.js`. The shared header, footer and WhatsApp components use this central source where practical.

## Update text

- English translations: `locales/en.json`
- Sinhala translations: `locales/si.json`
- Reusable institution content: `assets/js/config.js`
- Proposed marketing copy may be edited directly in the HTML files.

## Update the logo

Replace or update `assets/images/branding/` and `favicon.svg`. Until an official logo is approved, the text mark remains a neutral brand placeholder.

## Add courses

Add an object to `data/courses.json`. Supported fields include title, titleSi, category, subject, grade, level, medium, description, schedule, fee, objectives and availability. No HTML changes are required for normal course additions.

## Add teachers

Edit `data/teachers.json` only after the profile and photograph have been approved. Never add unauthorised qualifications or endorsements.

## Add announcements or events

Edit `data/announcements.json` or `data/events.json`. Keep feature and visibility flags disabled until institutional information is confirmed.

## Update colours

Edit CSS tokens in `assets/css/variables.css`. The project also provides dedicated layout, component, animation and responsive stylesheet layers.

## Publish photographs

Place approved, permitted images in `assets/images/` and use responsive WebP images where possible. Do not imply that stock photographs depict ESL Academy students or teachers.

## Deploy on GitHub Pages

1. Create a GitHub repository.
2. Push this project to the repository.
3. In repository Settings > Pages, choose GitHub Actions as the source.
4. The included workflow publishes the repository root.
5. Replace the example canonical URL, robots sitemap and structured data domains with the real GitHub Pages URL.

## Outstanding institutional approvals

- Official logo
- Verified teacher profiles
- Official address and branches
- Active programme schedules and fees
- Approved academic calendar
- Approved achievements and testimonials
- Official gallery permissions
- Institutional legal/privacy review

## Future backend expansion

The static repositories in `assets/js/services/` can later be replaced or extended by API-backed services without rewriting page components. Admissions currently prepare a WhatsApp or email draft only; it does not claim to submit or store an inquiry.
