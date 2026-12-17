# MediAxis — Complete Hospital Management Platform

A complete **multi-page** hospital management website with a working demo
console. Every section and every module has its own page with its own URL.
No database, backend or build step is required.

## Website pages (separate page per section)

| Page | File |
| --- | --- |
| Home | `index.html` |
| Solutions | `solutions.html` |
| Modules (searchable catalogue of all 17) | `modules.html` |
| Pricing (monthly/yearly toggle) | `pricing.html` |
| Resources & implementation guide | `resources.html` |
| Contact / book a demo | `contact.html` |

## Console pages (separate page per module, inside `app/`)

- `app/dashboard.html` — command dashboard, KPIs, patient flow, alerts
- `app/patients.html` — patients & UHID (register, search, edit, delete, CSV)
- `app/appointments.html` — appointments & OPD queue
- `app/doctors.html` — doctors & staff directory
- `app/beds.html` — beds & wards (admit / discharge)
- `app/pharmacy.html` — pharmacy & inventory
- `app/billing.html` — billing & collections
- `app/lab.html` — laboratory orders & reports
- `app/emergency.html` — emergency cases & ambulance fleet
- `app/surgery.html` — OT & surgery schedule
- `app/blood-bank.html` — blood stock, requests & issue
- `app/insurance.html` — insurance / TPA claims
- `app/hr.html` — HR roster, attendance & payroll
- `app/assets.html` — equipment assets & AMC maintenance
- `app/feedback.html` — patient feedback & grievances
- `app/reports.html` — reports, analytics, CSV export & print
- `app/settings.html` — hospital profile, roles & demo controls

Shared code lives in `assets/css/main.css` (design system) and
`assets/js/core.js` (data, modules and interactions). All pages share the
same demo data, so a patient registered on one page appears everywhere.

Advanced touches: modules mega-menu, department command tabs, scroll-reveal
animations, animated counters, module search, pricing toggle, console
notifications panel, global search with live results (Ctrl+K), and
print-ready reports.

## Data

This is a front-end demo. Sample data is stored only in the browser
(`localStorage`) so workflows can be tested without a database.
Use **Reset sample data** in the console to restore the original data.

For production use, connect a secure backend with authentication,
role-based access, a database, backups and audit logs.

## Run locally

Serve the folder (recommended, so all pages link correctly):

```bash
python3 -m http.server 8000
```

Then visit `http://localhost:8000`.

## Deploy

This is a static site. It can be hosted on GitHub Pages:
repository **Settings → Pages → Deploy from a branch → main → / (root)**.
