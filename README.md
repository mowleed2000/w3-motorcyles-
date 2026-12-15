# W3 Motorcycles

Marketing site for the motorcycle workshop at 12–14 The Vale, Acton, London W3 7SB. The site is for MOT, servicing and repairs. It does not sell bikes.

## Run

```bash
npm install
npm test
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). Bookings are stored in `data/bookings.sqlite` (created on first use, not committed).

The workshop desk is at [/admin](http://localhost:3000/admin).

- Password: `vale-workshop` (override with `ADMIN_PASSWORD`)
- Signing secret: override `ADMIN_SECRET` before any public deploy

The desk password is a local default so the diary can be opened. Change it before putting the site on the public internet. This app does not send email. A booking is saved, shown on screen, and listed on the desk. The customer is told to ring the shop.

## GitHub Pages preview

`npm run build:pages` writes a static site to `out/`, then copies it to the repository root, and adds `.nojekyll`. GitHub Pages for this repo publishes the root of `main`, so that copy is what https://mowleed2000.github.io/w3-motorcyles-/ serves. The booking flow on that build is demo mode: the same hours, validation and confirmation screen, stored in the browser with `localStorage`. It is labelled as a demo and is not sent to the workshop.

`npm run build` is the server build. It keeps SQLite, `/api/bookings`, and the password-protected desk at `/admin`.

GitHub Actions (`.github/workflows/pages.yml`) publishes `out/` to Pages on every push to `main`.

## What is real

| Item | Source |
| --- | --- |
| Name, 4.6 from 318 reviews, address, mobile 07747 987017 | Google Business Profile screenshot supplied with the brief, and the same address and phone on ReviewBritain |
| Hours: Mon–Wed & Fri 9am–6pm, Thu 9am–6:30pm, Sat 9am–3pm, Sun closed | Google place record and the same table on ReviewBritain. A Monday evening view that says “closed, opens 9am Tuesday” matches a 6pm Monday close |
| Landline 020 8743 9698, DVSA site S001762, Class 1 and Class 2 | DVSA-derived directories (Serviced247, using the February 2026 register; MOT Test Centre; Garage.co.uk). Call to confirm a tester is available — the register is updated every few months |
| MOT £29.65, sidecar £37.80, no VAT | [GOV.UK MOT test fees](https://www.gov.uk/getting-an-mot/mot-test-fees) |
| Reviews | Quoted from ReviewBritain and Chamber of Commerce UK, both attributing them to Google. No per-review star rating was on those copies, so none is shown |
| East Acton station about 0.6 miles | A local directory listing (0.65 miles) |

## What is not on the public pages, on purpose

- **Photographs.** The logo, the current shopfront, the earlier West London Bikes & Scooters frontage, and the small bike pictures were supplied by the shop. The bike files are about 100 pixels wide and are only used as thumbnails. The fascia shows an Instagram name; no public profile URL could be confirmed, so it is not linked.
- **Email.** `wlbs129@hotmail.com` appeared only on a third-party place summary and was not corroborated.
- **Servicing prices, tyre menus, brand franchises, free retests, collection as a standard service.** Not published by the shop. Reviews mention Vespas, a Triumph, MOTs, maintenance, and one-off help. The copy stays inside that.
- **Company status.** WEST LONDON BIKES & SCOOTERS LTD, company 07854117, incorporated 21 November 2011 at this address, is recorded at Companies House as in liquidation, with a compulsory winding-up order dated 4 April 2026. The Google listing still presents W3 Motorcycles at the address. This site uses the Google trading name and does not claim the limited company is trading.

## Booking rules

Modelled on the diary pattern used by FWR (Kennington), Duraida (Norbury), Alexandre Motorcycles and London Motorcycle Centre: choose the job, the bike, a live slot, then contact details.

- MOT: one ramp, every 30 minutes, last start one hour before close, at least one hour’s notice.
- Service and repair: drop-offs at 9:00, 10:30, 13:00 and (weekdays only) 15:00, two bikes per time, shared between those two job types. A drop-off has to be at least two hours before close, so Saturday ends at 13:00.
- Sunday is closed. The same slot cannot be double-booked: the write runs inside a SQLite `BEGIN IMMEDIATE` transaction and counts confirmed rows first.
- Cancelling a booking on the desk frees the slot.

## Competitor structure

Page order follows the garages that already rank for London motorcycle MOTs: utility bar and phone, hero with one clear price, services, how booking works, trust points, reviews, map and hours, short questions. The diary is a single page with steps, not a phone-only “call us” form.
