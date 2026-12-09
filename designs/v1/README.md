# Foretag InfoTech mockups, v1

Open `index.html` in a browser and use the menu to move between pages. Every page works offline except the Manrope font (Google Fonts) and the Google Maps embeds.

## Pages (27 + 4)
Each page sits in its own folder as `index.html`, nested like the future site URLs.

| # | Page | File |
|---|------|------|
| 1 | Home | `index.html` |
| 2 | About Us | `about/index.html` |
| 3 | Products (overview) | `products/index.html` |
| 4 | RFID Inlays & Labels | `products/rfid-inlays-labels/index.html` |
| 5 | RFID Windshield & Vehicle Tags | `products/rfid-windshield-vehicle-tags/index.html` |
| 6 | RFID Laundry Tags | `products/rfid-laundry-tags/index.html` |
| 7 | RFID Jewellery Tags | `products/rfid-jewellery-tags/index.html` |
| 8 | Industrial RFID Tags | `products/industrial-rfid-tags/index.html` |
| 9 | RFID Wristbands | `products/rfid-wristbands/index.html` |
| 10 | RFID Readers, Software & CCTV | `products/rfid-readers-software-cctv/index.html` |
| 11 | Solutions (overview) | `solutions/index.html` |
| 12 | Vehicle Tracking & Parking Management | `solutions/vehicle-tracking-parking/index.html` |
| 13 | Laundry Management | `solutions/laundry-management/index.html` |
| 14 | Warehouse, Asset & Inventory Management | `solutions/warehouse-asset-inventory/index.html` |
| 15 | Jewellery & Retail Solutions | `solutions/jewellery-retail/index.html` |
| 16 | Hospital & Event Management | `solutions/hospital-event-management/index.html` |
| 17 | Campus, Employee & Security Solutions | `solutions/campus-employee-security/index.html` |
| 18 | Logistics, Plant Automation & Solar | `solutions/logistics-plant-automation-solar/index.html` |
| 19 | Consultancy & Services (overview) | `consultancy/index.html` |
| 20 | Smart City Consultancy | `consultancy/smart-city/index.html` |
| 21 | Safe City Consultancy | `consultancy/safe-city/index.html` |
| 22 | Waste Management Consultancy | `consultancy/waste-management/index.html` |
| 23 | Industry 4.0 Consultancy | `consultancy/industry-4-0/index.html` |
| 24 | IoT Solutions Consultancy | `consultancy/iot-solutions/index.html` |
| 25 | End-to-End Project Management | `consultancy/project-management/index.html` |
| 26 | Industries We Serve | `industries/index.html` |
| 27 | Contact / Request a Quote | `contact/index.html` |
| – | Privacy Policy, Terms of Use, Thank-you, 404 | `privacy-policy/`, `terms-of-use/`, `thank-you/`, `404.html` |

Reference page per template (approve these first; siblings follow the same layout):
product = page 5, solution = page 12, consultancy = page 20.

## Shared files
- `styles.css`: design tokens and every component (home page section first, then inner pages)
- `main.js`: header, dropdowns, mobile menu, FAQ, count-up, gallery thumbnails, datasheet/catalogue download dialog, form check and redirect to the thank-you page (mockup only, nothing is sent)
- Header, menus, footer, floating WhatsApp button and mobile Call / WhatsApp / Quote bar are identical on every page (between the `chrome:top` / `chrome:bottom` markers)
- `assets/foretag-logo.png`, `assets/foretag-logo-white.png`: logo cut from the proposal PDF (low resolution, to be replaced)
- `assets/video/`: hero video loop and poster (Pexels stock)
- `assets/img/`: Pexels stock photos, cropped and compressed (`x-*.jpg` were added for the inner pages)

## Contact details used
- Phone / WhatsApp: +91 99108 31371 (top bar, quote panels, contact page, footer; Call and WhatsApp buttons link to it)
- Email: info@4tag.co.in

## Demo values to replace (shown on the page as if real)
Made-up values so the mockups look finished. Confirm or replace each one with Foretag before launch. **Every spec on every product page must be checked against the Foretag company profile (May 2021) and current products.**

| Where | Where on the page | Demo value shown | Replace with |
|---|---|---|---|
| Home, About | Trust panel / stats band | 8+ years, 250+ projects delivered | Real years in business and project count |
| Home | Client logo strip | 8 generic sector marks (Municipal Corporation, Smart City SPV, Logistics Park, City Hospital, Steel Plant, Retail Chain, Gold Jewellers, Central Warehousing) | Real client logos, with permission |
| All pages | Quote panels, contact page, footer | Deoghar, Jharkhand 814112, India | Full street address |
| All pages | Footer map, contact page map | Google Map of Deoghar town | Map pinned to the office |
| All pages | FAQ answers | Drafted from the proposal | Answers confirmed by Foretag |
| Windshield & Vehicle Tags | Key specs, two spec tables | 860–960 MHz (865–867 India band); 110×30 mm PET windshield tag; 130×42×6 mm ABS headlamp tag, up to 8 m on metal, IP67; temperatures, memory | Specs from the company profile (12 m range is from the proposal) |
| Windshield & Vehicle Tags | FAQ | MOQ 500 standard / 1,000 custom | Real MOQ |
| Vehicle Tracking & Parking | Hero stats, FAQs | Gate opens in under 2 s; 3–5 days per gate, 2–4 weeks for large sites | Confirmed figures |
| Smart City | Hero stats | 12+ city projects; 4 states | Real counts |
| Smart City | Project experience (3 cards) | Municipal smart parking plan (38 zones, 5 months); Smart city SPV ICCC (6 systems, 420 cameras); Township street lighting (2,600 points, 41% saved) | Real projects, or remove the section |
| Safe City | Hero stats | 1,800+ camera locations surveyed; 9 safe city and campus projects | Real counts |
| Safe City | Project experience (3 cards) | District police city CCTV plan (260 locations, 4 months); Smart city SPV ANPR (14 entry points, 94% plate reads); PSU township (8 gates, 310 cameras) | Real projects, or remove the section |
| Waste Management | Hero stats | 1.2 lakh households; 6 urban local bodies; daily ward-wise reports | Real counts / reporting frequency |
| Waste Management | Project experience (3 cards) | Municipal corporation (68,000 households, 32 wards); Nagar parishad (45 vehicles, missed pickups down 58%); Industrial township (1,150 bins, 3 months) | Real projects, or remove |
| Industry 4.0 | Hero stats | 15+ plants assessed; 8–12% OEE gain in year one | Real figures, or remove |
| Industry 4.0 | Project experience (3 cards) | Auto component plant (64 machines, 11% OEE gain); Steel PSU roadmap (5 units, 4 months); Packaging maker (6,500 crates, 99.2% stock accuracy) | Real projects, or remove |
| Laundry Management | Hero stats | 300+ items in one bulk read; 200-wash tag life; 99.5% count accuracy | Confirmed figures |
| Laundry Management | Benefits card | 20-minute cart count down to under 10 seconds | Real comparison from a Foretag site |
| Warehouse, Asset & Inventory | Hero stats | 10× faster than barcode; up to 99% accuracy; 500+ tags read per second | Confirmed figures / reader spec |
| Warehouse, Asset & Inventory | FAQs | Go-live in 3 to 6 weeks; ERP integration by Excel import or API | Foretag's real timeline and integrations |
| Jewellery & Retail | Hero stats | Full showroom count under 15 min; weight + HUID linked to each tag | Confirmed figure; confirm software stores HUID and weight |
| Jewellery & Retail | Problem list, FAQ, use-case card | Manual counts take 2 to 3 hours; Excel export / billing link; branch and karigar transfer tracking | Real figure; confirm software features |
| Hospital & Event | Hero stats | 1 s bedside ID check; up to 15,000 visitors per hour at gates | Confirmed figures |
| Hospital & Event | FAQs, hardware line | Wristband materials; 3–4 weeks setup (10 days repeat events); HIS link by API; dashboard modules | Confirmed range, lead times, integrations |
| Campus, Employee & Security | Hero stats | Under 1 s per tap; 2,000 students per gate per hour; 100% patrol checkpoints logged | Confirmed figures |
| Campus, Employee & Security | Attendance card, FAQ | SMS to parents; payroll-ready reports; Excel / API to ERP, HRMS, payroll | Confirm features and integrations |
| Logistics, Plant Automation & Solar | Hero stats | 99.8% dock-door read accuracy; 25+ year solar tag life | Confirmed figures |
| Logistics, Plant Automation & Solar | MNRE card, FAQs | Solar tag data fields; SAP, Tally, Oracle, MES integration | Current MNRE data fields; confirmed integrations |
| All solution pages | Enquiry side panel | Free site survey; installation & training; AMC support; call back within one working day | Confirm once for all pages |
| About | Stats band | 8+ years, 250+ projects, 21+ solutions, 10 tag families (same as home) | Confirmed figures |
| About | Milestones | 2017 founded; 2018 vehicle/parking; 2020 laundry, jewellery, wristbands; 2022 industrial tags and software; 2024 consultancy; 2026 250+ projects | Real company history |
| About | Mission, vision, values; team role cards | Copy and 4 roles written for the mockup | Foretag's own statements and team structure |
| About | Why Foretag / FAQ | "MSME registration details shared on request" | Confirm wording or show the Udyam number |
| Contact | Office hours | Mon–Sat 9:30 am–6:30 pm, Sunday closed; WhatsApp replies within the working day | Real hours |
| Contact | Visit section | Office visits by appointment; site visits across India | Confirm |
| Contact | FAQ | Quote within 1 working day; MOQ, samples, pan-India delivery | Real MOQ and lead times |
| Thank-you | Next-step cards | Reply within one working day; catalogue by email | Real process |
| Privacy Policy, Terms of Use | Whole page | Plain-English draft (3-year retention, Google Analytics, Deoghar jurisdiction) | Review by Foretag / a lawyer |
| IoT Solutions | Hero stats, connectivity table | 3,500+ sensors deployed; LoRaWAN/NB-IoT/4G/Wi-Fi range and battery figures | Real count; confirmed figures |
| IoT Solutions | Project experience (3 cards) | Pharma cold rooms (14 rooms, 96% excursions caught); water board tanks (62, 6-yr battery); steel plant energy (180 points, 11% saved) | Real projects, or remove |
| IoT Solutions | FAQs | Pilot of 20–50 sensors over 6–8 weeks; APIs, MQTT, file exports | Foretag's standard pilot and integrations |
| Project Management | Hero stats | 60+ projects; 98% milestones on time; 4-hour AMC response | Real figures and SLA |
| Project Management | Project experience (3 cards) | Central PSU warehouse (85,000 items, 14 weeks); 500-bed hospital (22 wards, 99.2% uptime); university campus (9 gates, 240 cameras) | Real projects, or remove |
| Project Management | FAQs, Why Foretag | 8–16 weeks per site; quarterly preventive visits; spares in stock; in-house engineers | Confirmed timelines, AMC terms |
| Consultancy & Services | Hero stat, training card | 60+ projects; manuals in English and Hindi | Real count; confirm languages |
| Consultancy & Services | Project highlights (3 cards) | Smart parking (38 zones); waste collection (42,000 households, 94% coverage); PSU warehouse (85,000 items) | Real projects, or remove |
| All consultancy pages | Booking form side panel | Free first meeting; vendor-neutral advice; Pan-India; reply within one working day | Confirm with Foretag |
| RFID Inlays & Labels | Key specs, HF/UHF spec tables, sizes table | UHF up to 10 m; HF 2–10 cm (14443A) / up to 60 cm (15693); memory, temperatures, roll formats; 5 sample sizes with ranges | Specs from the Foretag company profile |
| RFID Inlays & Labels | FAQ | MOQ 1,000 standard / 5,000 custom | Real MOQ |
| RFID Laundry Tags | Key specs, two spec tables | 200+ / 150+ washes; 90 °C wash, 180–200 °C ironing, 40–60 bar; sizes 55×12×1.8 and 70×15×1.2 mm; up to 4–5 m | Specs from the company profile |
| RFID Laundry Tags | FAQ | 200–300 pieces counted in under a minute; MOQ 1,000 / 5,000 | Real figures |
| RFID Jewellery Tags | Key specs, two spec tables | 1,000 pieces counted in about 2 minutes; label tag up to 1.5 m (72×12 / 60×24 mm); hard tag up to 3 m (38×22×5 mm) | Specs from the company profile |
| RFID Jewellery Tags | FAQ | Label tags from 1,000 pieces | Real MOQ |
| Industrial RFID Tags | Key specs, 4 spec tables | Up to 10 m; tyre 4 m/2 m, 60×25 mm, −40 to +150 °C; pallet 10 m, 95×25×3 mm, IP68; solar 6 m, 25-year life, data fields; IT asset 3 m on metal, 40×15×1.5 mm | Specs from the company profile; current MNRE data fields |
| Industrial RFID Tags | FAQ | MOQ 500 standard / 5,000 solar | Real MOQ |
| RFID Wristbands | Key specs, 4 spec tables | HF up to 5 cm, UHF up to 2 m; silicone 65/55 mm, IP68, 2–3 years; fabric 350×15 mm; disposable adult 260×25 / infant 180×20 mm, 30 days | Specs from the company profile |
| RFID Wristbands | FAQ | MOQ 500 standard / 1,000 custom fabric; 10–15 working days | Real terms |
| Readers, Software & CCTV | Key specs, reader table | Up to 15 m; 5 reader types with ranges (15 / 10 / 8 m, 2 m gate, 30 cm) and ports | Real reader models and specs |
| Readers, Software & CCTV | Software list, CCTV cards | Alerts, reports, REST API, Android app, cloud/on-premise; 2–8 MP, 50 m night vision, 8–64 ch NVR, 30-day storage | Confirmed features and CCTV range |
| Readers, Software & CCTV | FAQ | 1-year warranty then AMC; ERP, HIS, parking billing, attendance integrations | Real terms |
| All product pages | Note under buttons, Why Foretag, quote panel | Site survey, sample testing, pre-encoding, custom printing, AMC, pan-India supply | Confirm services offered |
| Products overview | At-a-glance table (10 tag families) | Read ranges, materials and mounting for each family (windshield 12 m from the proposal) | Specs from the company profile |
| Products overview | Hero stats, FAQ | 10 tag families; HF + UHF; up to 12 m; standard tags from 500 pieces; samples for pilots | Confirm |
| Solutions overview | H1 and group intros | "21+" solutions, 23 named in seven groups, each with a one-line description | Confirm the list and count against the company profile |
| Solutions overview | FAQs | Pilot of 2 to 4 weeks; ERP, WMS, HR integration by API or file export | Real pilot length and integrations |
| Industries | FAQs | "Pays for itself within the first year"; tender support offered | Confirm or remove |
| Industries | Sector strip | 11 generic sectors (municipal corporations, smart city SPVs, PSUs, steel and cement plants, ...) | Real client sectors |

## Also needed from Foretag
- High-resolution logo (AI/SVG). The current one is cut from the proposal PDF.
- Product photos for each tag family, and project photos, to replace the stock images and video.
- Updated specs and any products added since 2021; datasheet PDFs and the catalogue PDF for the download buttons.
- Client logos (with permission), real project highlights for the consultancy pages, and certifications if they want them shown.
- Review of the Privacy Policy and Terms of Use text.

## Stock media sources (Pexels licence, free for commercial use)
Video: 3324160, 4477603, 6079421.
Photos (home): 13657375, 17321061, 8774448, 29043373, 3806252, 31499386, 25384403, 3717242, 4483942, 9594681, 20858959, 18271838, 7973039, 13559095, 34207359, 37080686, 31047139, 1427107, 6011601, 4484154, 8961008, 4148472.
Photos (inner pages, `x-*.jpg`): access-card 13657444, cctv-city 30546987, container-yard 12464231, control-room 19317897, factory-line 34718930, handheld-scanner 4483941, hospital-ward 7250788, iot-board 36169774, jewellery-display 7314460, laptops-office 7689881, linen-stack 6466227, office-team 7580648, pallets 34908275, parking-lot 15216662, project-team 8961133, smart-city 6307433, solar-panels 15751130, toll-plaza 16310595, waste-bins 36086364, wristband-event 118033 (IDs on pexels.com).
