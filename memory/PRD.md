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

## Backlog
- P0: Replace placeholders (address, mobile, email, hours, stats numbers) when user shares
- P1: Client logos / past projects gallery, WhatsApp button, email alerts for enquiries
- P2: SEO setup, project detail pages
