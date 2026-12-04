# VEKTOR Portfolio v2 (`@vektor.studio`)

Conversion-focused, single-page portfolio website ready for GitHub Pages (pure HTML, CSS, and vanilla JS).

---

## What's Included

- **Real Uploaded Videos:** Web-optimized copies of your `9:16` edits from `Media videos/` (`final-edit-9x16.mp4`, `robert-before-after-9x16.mp4`, `year-01-final-edit.mp4` — deduplicated `Portfolio 1.mp4`) plus extracted `.jpg` thumbnails in `thumbs/`.
- **Direct Links:** Instagram (`@vektor.studio`), configurable Google Drive Portfolio URL (`DRIVE_PORTFOLIO_URL`), Direct Email (`contact.vektorstudio@gmail.com`), and Booking URL (`BOOKING_URL`).
- **Other Agencies vs VEKTOR Table:** Side-by-side comparison highlighting niche fluency, custom AE motion, retention pacing, and workflow.
- **No Packages Section:** Clean conversion flow without package pricing cards.
- **Tabbed Questionnaire + Contact Us Console:** Asks **Name**, **Video Type** (`Short-Form` / `Long-Form` / `Both`), and **Budget (MCQ)** with zero-setup `mailto:` + Copy & Instagram DM (and optional `FORM_ENDPOINT` webhook support), paired with a dedicated **Contact Us** tab.

---

## Quick Configuration (`script.js`)

Open `script.js` and update the top constants:

- `DRIVE_PORTFOLIO_URL` — Paste your public Google Drive portfolio folder link.
- `BOOKING_URL` — Paste your Calendly / Cal.com link.
- `FORM_ENDPOINT` — *(Optional)* Paste a Formspree or Web3Forms endpoint for silent form submissions.
- `SHOW_LONG_FORM_DEMO_SLOTS` — Set to `false` if you want to hide the 3 `16:9` demo slots until you add your YouTube links to `LONG_FORM_SLOTS`.

---

## Deploying to GitHub Pages

1. Create a new public GitHub repository (e.g., `vektor-portfolio`).
2. Upload everything inside `vektor-portfolio-v2/` (`index.html`, `styles.css`, `script.js`, `videos/`, `thumbs/`, `README.md`) to the root of the `main` branch. (All `.mp4` files are under 12 MB for easy browser upload and fast mobile playback.)
3. Go to **Settings → Pages → Build and deployment → Deploy from a branch (`main` / `/ (root)`)** and click **Save**.
