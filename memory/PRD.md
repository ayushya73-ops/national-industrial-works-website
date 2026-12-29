# PRD — National Industrial Works Company Profile

## Original problem statement
"I want to build a company profile will you build it for me"
"https://www.vardhmaninsulation.com/ i am sharing you this link because we are insulation contractors. My Company name is National Industrial Works. We do hot & cold insulation, sound insulation, false ceiling, false flooring, epxoy coating. so use real images and design company logo as per your choice. please make an extraordinary brochure from marketing point of view and other details like office address, mobile no i will share you"

## Architecture
- React (CRA) + Tailwind + framer-motion + lenis + react-fast-marquee; FastAPI + MongoDB
- Routes: `/` website, `/brochure` 4-page A4 print-ready brochure (Print/Save PDF), `/admin` passcode inbox
- API: POST /api/inquiries (public), GET /api/inquiries (X-Admin-Key = ADMIN_PASSCODE)
- Content lives in `frontend/src/data/content.js` (COMPANY placeholders for address/phone/email/hours, STATS placeholders)

## User personas
- Plant/facility managers & purchase teams looking for insulation/finishing contractors
- Company owner reading enquiries

## Core requirements
- Company profile site + marketing brochure, real images, custom logo, 5 services, contact form

## Implemented (2026-12-29)
- Dark industrial design, SVG NIW logo + favicon, kinetic masked hero, 3D tilt/parallax hero image, marquee, About+values+stats, services bento, industries, process, brochure CTA, contact form, footer
- Printable brochure page, admin enquiries inbox
- 2026-12-29: Client names verified online & corrected; 11 real logos saved locally (public/img/clients); text tiles for Zydus, Baxter, MSN, Resipol, Texworld (no clean logo file found); Antelopus Selan Energy + S.Mark Oil Field Engineering added; 6th service "Ducting & Duct Insulation" added (bento 7/5/5 + 4/4/4, brochure)

- 2026-12-29: Baxter official logo (SVG from baxter.com). New /why-insulation education page (basics, interactive bare vs insulated pipe, benefits, risks, which-service finder, FAQ, CTA); "Why Insulate?" in header nav; Lenis moved to hooks/useLenis
- 2026-12-29: All client logos shown in full colour (Intas blue, Kitten Oncology purple originals); added Chiripal Poly Films Ltd. (Bareja Plant); client grid 2/3/6 cols, brochure 9 cols
- 2026-12-29: Added Sayaji Industries Ltd. (Maize Products, SVG logo from sayajigroup.in); removed Texworld Fashions
- 2026-12-29: Real office address (B-401 Sky City Arcade, Shela, Ahmedabad 380058) and mobiles (+91-9825170291 / +91-9898239345) added; email, hours, stats still placeholders

## Backlog
- 2026-12-29: Email enquiry@niw.com added; hours & stats still placeholders
- 2026-12-29: Working hours 9:00 AM – 8:00 PM added; only stats numbers remain placeholders
- P0: Replace placeholders (address, mobile, email, hours, stats numbers) when user shares
- P1: Client logos / past projects gallery, WhatsApp button, email alerts for enquiries
- P2: SEO setup, project detail pages
