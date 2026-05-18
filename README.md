# Alma — H-1B Registration Dashboard

Attorney-facing prototype for the H-1B Lottery Registration Automation product (PRD v1.0).

## Deploy to Vercel (2 minutes)

### Option A — Vercel CLI
```bash
npm install -g vercel
vercel
```
Follow the prompts. Vercel auto-detects Vite — no config needed.

### Option B — GitHub + Vercel UI
1. Push this repo to GitHub
2. Go to [vercel.com/new](https://vercel.com/new)
3. Import the repo — Vercel auto-detects Vite
4. Click **Deploy**

No `vercel.json` required. Vercel infers:
- **Build command:** `vite build`
- **Output directory:** `dist`
- **Framework:** Vite

---

## Run locally

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173)

---

## What's in the prototype

| Feature | Description |
|---|---|
| Registration dashboard | 12 mock clients with live status, completeness bar, G-28 signature tracking |
| Stat cards | Clickable to filter by status |
| Filter tabs | All / Ready / Needs Review / Submitted / Draft |
| Row click → flyout | Slides up from bottom-right; 3 tabs: Beneficiary, Employer, Job Details |
| Issue banners | Error (red) and warning (amber) flags inline in flyout |
| Approve & Submit | Transitions status to Submitted with timestamp; locked for non-Ready cases |
| Submit all Ready | Bulk submit all Ready registrations in one click |
| Season progress bar | Live completion tracking |

## Project structure

```
src/
├── App.jsx          # Dashboard, table, stat cards, filter tabs
├── data.js          # Mock client data and status config
├── index.css        # Design tokens and base styles
├── main.jsx         # React entry point
└── components/
    └── Flyout.jsx   # Slide-up review panel
```
