# Foretag InfoTech: Page Mockups

## Objective

Design page mockups for the new Foretag InfoTech website and send them to the client for approval. The work in this folder stops at approved mockups. Development (a custom WordPress theme) comes later and is out of scope here.

Source of truth for scope, content and style: [project-details/Foretag-InfoTech-Website-Proposal.pdf](project-details/Foretag-InfoTech-Website-Proposal.pdf) (WebSpider Solutions proposal, 8 Dec 2026). Read it before making scope or content decisions. If this file and the proposal disagree, follow the proposal and update this file.

## Parties

- **Client:** Foretag InfoTech Private Limited, Deoghar, Jharkhand. Domain 4tag.co.in. MSME-registered RFID company: tags, readers, software, healthcare wristbands, CCTV, complete RFID solutions, plus consultancy (smart city, safe city, waste management, Industry 4.0, IoT, project management). Tagline: "Inspiring Ideas for Innovations".
- **Agency:** WebSpider Solutions (Aditya Kumar, Founder & CEO). Mockups are presented under the WebSpider name.
- **Audience for the mockups:** the Foretag team, who are not designers. Anything sent to them should be easy to review on a phone (they will often open links from WhatsApp).

## Approval workflow

1. **Week 1:** Home page mockup → client approval. Lock the design system (header, footer, cards, forms, buttons) here.
2. **Week 2:** Inner page templates → client approval: product page, solution page, consultancy page, plus overview, About, Industries and Contact.
3. The contract includes **2 rounds of design changes**. Track each round (see "Revisions" below). Extra rounds or new pages are quoted separately, so flag any request that goes beyond the 27 pages or past round 2 instead of quietly doing it.

Pages that share a template (e.g. the 7 product pages) are approved as one template plus its real content. At the user's request (9 Dec 2026), v1 contains every page at once rather than one page per template; feedback on a template applies to all its sibling pages.

## Design system (from the proposal; do not change without client sign-off)

- **Benchmark:** Perfect ID (perfectid.com). Calm, corporate, lots of white space, easy to scan. Avoid the clutter of ID Tech / Indian RFID (no stacked carousels, no repeated CTAs, no promo noise).
- **Colours:** Foretag navy `#163E6E` (primary), signal cyan `#2DB4E8` (buttons, highlights), white and soft grey backgrounds.
- **Type:** Inter or Manrope, for headings and body.
- **Motif:** the signal icon from the Foretag logo, used subtly across sections.
- **Mobile first:** design and check every page at phone width before desktop.
- **Main menu:** Home | About | Products | Solutions | Consultancy | Industries | Contact, plus a sticky "Get a Quote" button and a floating WhatsApp button.
- **Recurring components:** product cards (photo, one spec line, "View Details"), industry image tiles, client logo grid, short "Talk to Us" / quote form (name, company, mobile, email, product interested, message), spec tables, FAQ blocks, Download Datasheet / Get Bulk Quote / WhatsApp buttons, "Book a Consultation" form on consultancy pages.

## The 27 pages

| # | Page | Section |
|---|------|---------|
| 1 | Home | Core |
| 2 | About Us | Core |
| 3 | Products (overview) | Products |
| 4 | RFID Inlays & Labels (HF + UHF) | Products |
| 5 | RFID Windshield & Vehicle Tags | Products |
| 6 | RFID Laundry Tags | Products |
| 7 | RFID Jewellery Tags | Products |
| 8 | Industrial RFID Tags (tyre, pallet/crate, solar PV, laptop/IT) | Products |
| 9 | RFID Wristbands | Products |
| 10 | RFID Readers, Software & CCTV | Products |
| 11 | Solutions (overview, all 21+ solutions) | Solutions |
| 12 | Vehicle Tracking & Parking Management | Solutions |
| 13 | Laundry Management | Solutions |
| 14 | Warehouse, Asset & Inventory Management | Solutions |
| 15 | Jewellery & Retail Solutions | Solutions |
| 16 | Hospital & Event Management | Solutions |
| 17 | Campus, Employee & Security Solutions | Solutions |
| 18 | Logistics, Plant Automation & Solar | Solutions |
| 19 | Consultancy & Services (overview) | Consultancy |
| 20 | Smart City Consultancy | Consultancy |
| 21 | Safe City Consultancy | Consultancy |
| 22 | Waste Management Consultancy | Consultancy |
| 23 | Industry 4.0 Consultancy | Consultancy |
| 24 | IoT Solutions Consultancy | Consultancy |
| 25 | End-to-End Project Management | Consultancy |
| 26 | Industries We Serve | Industries |
| 27 | Contact / Request a Quote | Core |

Also included, lower priority: Privacy Policy, Terms of Use, Thank-you page, 404 page.

Section-by-section content for Home and for each template (product, solution, consultancy) is in section 5 of the proposal. Follow it.

## Content rules

- **No placeholder look on the page.** Where a detail is unknown (years in business, project counts, address, client logos, specs), show a realistic demo value so the mockup looks finished. No "XX", "To confirm" badges or "Client logo" boxes. Client logos use generic sector marks (e.g. "Municipal Corporation"), never real or invented company names. Decided 9 Dec 2026: keep the sector marks for launch and do not ask Foretag for client logos; consultancy pages carry no project-experience section. No testimonials or certifications unless Foretag supplies them.
- **Record every demo value** in that version's `README.md` under "Demo values to replace", with where it appears and what should replace it. Real details the client has confirmed go under "Contact details used" (e.g. phone +91 93104 17739).
- **Specs** come from the Foretag company profile, which is dated May 2021 and is not in this folder yet. All specs and claims must be confirmed by the Foretag team before launch.
- **Images:** stock or render images are fine for mockups. List them in the README as stock to be replaced; don't label them on the page.
- **Copy:** plain, specific B2B language written around how Indian buyers search (e.g. "RFID windshield tag for parking", "RFID laundry tag supplier"). Each page gets a clear H1 and question-style FAQ blocks, since SEO and AI-search readiness is part of the brief.

## Still needed from Foretag

High-resolution logo (AI/SVG/PNG), product photos, updated specs and new products since 2021, certifications, and domain/hosting access (4tag.co.in).

## Working conventions

- **Format:** static HTML/CSS mockups (one shared stylesheet holding the design tokens above), so they look like the real site, work on phones, and carry over into the WordPress build. Deliver the HTML files themselves; do not publish them as Claude artifacts. Export PDF or PNG only if the client asks for it.
- **Folder structure (required):**
  ```
  project-details/          client inputs (proposal, company profile, logos, photos). Read-only.
  designs/
    v1/                     everything for version 1 lives here, and only here
      index.html            the home page (page 1)
      <section>/<slug>/index.html   every other page in its own folder, nested like the live URLs:
                            about/index.html, products/index.html, products/rfid-windshield-vehicle-tags/index.html,
                            solutions/vehicle-tracking-parking/index.html, consultancy/smart-city/index.html,
                            industries/, contact/, privacy-policy/, terms-of-use/, thank-you/ (404.html stays at the root)
      styles.css            shared stylesheet with the design tokens
      main.js               shared behaviour (header, menus, FAQ, form)
      assets/               images, icons, fonts used by v1
      feedback.md           client feedback received on v1
    v2/                     next version, same layout, created only when a new version is sent
  ```
  - Every file belonging to a version (HTML, CSS, assets, exports, notes, feedback) goes inside that version's folder. Nothing version-specific at the root of `designs/` or the project.
  - Each version is self-contained: no links or asset paths pointing into another version's folder.
  - All paths are relative (`../../styles.css`) and internal links end in `index.html`, so pages work when opened straight from disk.
  - Header, menus, icon sprite, footer and floating buttons are shared "chrome": every page holds them between `<!-- chrome:top -->` / `<!-- chrome:bottom -->` markers, kept identical across pages. Change them on one page, then copy the block to all pages (a sync script does this), never edit one page's copy alone.
  - Never edit a version after it has been sent to the client. Start the next version by copying the whole folder (e.g. `designs/v1/` → `designs/v2/`) and make the changes there.
- **Revisions:** in each version's `feedback.md`, record the client's feedback, its date and what changed in the next version, so the count of design rounds stays clear.
- **Before sending anything to the client,** check: mobile and desktop widths, brand colours and fonts, menu and footer match across pages, no lorem ipsum left where real content exists, placeholders clearly labelled, and every CTA (Get a Quote, WhatsApp, Datasheet) present where the proposal says it should be.
