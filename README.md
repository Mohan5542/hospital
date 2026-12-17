# MediAxis — Complete Hospital Management Platform

A complete static hospital management website with a working demo console.
No database, backend or build step is required.

## Website pages

- Home — product overview, patient journey, solutions, security, benefits and FAQ
- Solutions — hospitals, clinics, chains, diagnostic centres, day-care and pharmacy
- Modules — complete module catalogue
- Pricing — clinic, hospital and chain plans
- Resources — implementation guides and go-live timeline
- Contact — demo request form (generates a local reference; sends nothing to a server)

## Live demo console modules

- Command dashboard with KPIs, patient flow, bed occupancy and alerts
- Patients & UHID — register, search, filter, view, edit, delete, CSV export
- Appointments & OPD — booking, tokens and queue status updates
- Doctors & staff — directory, duty status and appointment booking
- Beds & wards — live occupancy, admit patients and discharge flow
- Pharmacy & inventory — stock control, low-stock alerts and valuation
- Billing & insurance — invoices, balances, collections and CSV export
- Laboratory — test orders and report status tracking
- Emergency & ambulance — triage cases and fleet dispatch status
- OT & surgery — theatre scheduling and procedure status
- Blood bank — group-wise stock, requests and issue control
- Insurance claims — TPA/scheme tracking to settlement
- HR & payroll — duty roster, shifts, attendance and payroll totals
- Assets & maintenance — equipment register and AMC tracking
- Feedback & grievances — patient ratings and resolution tracking
- Reports & analytics — collection rate, occupancy, department load, exports and print
- Settings & access — hospital profile, role plan and demo data controls

## Data

This is a front-end demo. Sample data is stored only in the browser
(`localStorage`) so workflows can be tested without a database.
Use **Reset sample data** in the console to restore the original data.

For production use, connect a secure backend with authentication,
role-based access, a database, backups and audit logs.

## Run locally

Open `index.html` in a browser, or serve the folder:

```bash
python3 -m http.server 8000
```

Then visit `http://localhost:8000`.

## Deploy

This is a static site. It can be hosted on GitHub Pages:
repository **Settings → Pages → Deploy from a branch → main → / (root)**.

## Files

- `index.html` — website structure and marketing pages
- `styles.css` — complete responsive design system
- `app.js` — demo data, console modules and interactions
