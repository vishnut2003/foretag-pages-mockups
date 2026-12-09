# v1 go-live readiness check

Checked 9 Dec 2026, after commit `44402f0` (go-live sheet replies applied).

**Verdict:** not ready to go live; ready to send to Foretag for review. The build passes every check below. What is missing is client approval and real content, mostly from Foretag.

## Passed (all 31 pages)

- No broken internal links or missing images.
- Every page renders at 375 px (phone) and 1366 px (desktop) with no horizontal scroll and no script errors.
- Header, menus and footer are the same on every page.
- No lorem ipsum, "XX" or "to confirm" text.
- One H1 per page.
- CTAs where the proposal asks for them:
  - Get a Quote and WhatsApp on every page
  - Download Datasheet and Get Bulk Quote on product pages
  - Book a Consultation on consultancy pages
  - FAQ blocks on every content page
- Quote forms have all six fields: name, company, mobile, email, product interested, message. On the consultancy forms, "organisation" stands in for company.
- Changes from 9 Dec render correctly: Home and About stats, About timeline from 2020, product spec tables, new office address.

## Blocking go-live

1. **No client approval yet.** v1 has not been sent (`feedback.md` has no sent date). The 2 design rounds come first.
2. **49 demo values still read as fact on the pages.** Examples: "200+ washes", "4-hour AMC response", MOQs, office hours, "11 industries served". Each one needs confirming or removing before launch. The full list is in `../README.md` under "Demo values to replace".
3. **Forms and downloads don't work yet.** The quote forms send nothing (they only redirect to the thank-you page). The catalogue and datasheet buttons have no PDFs behind them.
4. **Assets:**
   - The logo is a low-resolution cut from the proposal (576 × 198 px); we need AI, SVG or a high-res PNG.
   - All 42 photos and the hero video are stock.
   - Footer and contact maps point at Deoghar town, not the office.
5. **Launch SEO is missing:**
   - no favicon, Open Graph tags, canonical tags or JSON-LD schema on any page
   - meta descriptions over 165 characters on 27 pages, which Google will cut off
6. **Domain and hosting access** for 4tag.co.in has not been received.

Items 3, 4 (maps) and 5 belong to the WordPress build phase, not this mockup folder.

## Resolved

- **Phone number (9 Dec 2026):** the site used +91 99108 31371, but the Foretag product PDF gives mobile 93104 17739. On your instruction, all pages now use +91 93104 17739: displayed number, call links and WhatsApp links.
- **Two products with no source (9 Dec 2026):** the woven textile laundry tag and the headlamp / anti-metal vehicle tag were in neither the Foretag PDF nor the proposal. Both removed; the laundry and windshield pages now show one spec table each.
- **Privacy Policy and Terms of Use (9 Dec 2026):** marked resolved; the draft text stands as written. It still says the site uses Google Analytics, so add GA in the WordPress build or remove that section.

## Optional, from the Foretag PDF

- Show the CIN (U29309JH2020PTC015231) and GST number (20AAECF2574M1ZN) on the About page instead of "MSME registration details shared on request", if Foretag agrees.
- The PDF has real (low-resolution) product photos. Go-live sheet row 2 (product photos) has no reply yet, so stock images stay for now.

## Next step

Send v1 to Foretag with a short list asking them to confirm:
- the key demo figures
