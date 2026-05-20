# Verdantia (EchoHabitat) — PRD

## Original Problem Statement
> "www.verdantia.nl sitesine gir ve eksik yerleri tamamla. 'Contact' butonu calismiyor, bu problemi coz."
> (Visit www.verdantia.nl, complete missing parts, fix the broken Contact button.)

## User Choices
- Rebuild from scratch with a more modern design (user did not have source code).
- Working contact form connected to backend; submissions stored in MongoDB.
- Language: Dutch (matches original site).
- Email recipient (informational): info@verdantia.nl.
- Email delivery (SendGrid/Resend): deferred — currently MongoDB-only.

## Architecture
- Backend: FastAPI (`/app/backend/server.py`) on supervisor :8001, `/api` prefix.
- Frontend: React 19 + Tailwind + framer-motion + sonner + lucide-react (`/app/frontend/src/App.js`).
- Storage: MongoDB collection `contact_messages` ({id, name, email, subject, message, created_at ISO}).
- Design: Editorial / organic earthy theme — Cormorant Garamond + Outfit; forest-green primary (#2C4C3B), warm parchment background (#F4F1ED).

## Personas
- Sustainability-minded Dutch consumer browsing premium eco home & personal-care products.
- Brand prospect submitting questions via the Contact form.

## Core Requirements
- Modern Dutch landing page with: Hero, Ons Verhaal, Collectie (3 categories), Uitgelichte Producten (4), Duurzaamheid stats, Contact form, Footer (KVK 73005851 / BTW NL004567890B01 / info@verdantia.nl / Ma–Vr 09:00–17:00).
- Working `POST /api/contact` with validation (EmailStr, min lengths).
- Nav "Neem Contact Op" CTA scrolls smoothly to #contact (the broken-button complaint).

## Implemented (2026-01)
- Landing page with 6 sections, glass-morphism nav, framer-motion entrance + scroll-in animations.
- Contact form (name, email, subject, message) with inline validation, loading state, sonner toast, post-submit success card + "Stuur nog een bericht" reset.
- Backend endpoints: `GET /api/`, `POST/GET /api/status`, `POST/GET /api/contact` (201 on create, 422 on invalid).
- Testing iteration 1: 100% pass (backend 7/7, frontend all flows).

## Backlog
- P1: Wire actual email delivery via SendGrid or Resend to info@verdantia.nl (requires user-provided API key).
- P2: Real product catalog & shop page (currently 4 showcase products).
- P2: Hollandaca/Engels language toggle.
- P3: Newsletter signup, blog ("Editie"), product detail pages, cart.
- P3: Admin view to read submitted contact_messages.

## Next Tasks
- Confirm with user whether to add SendGrid/Resend integration now.
- Optional: split App.js (~615 lines) into per-section component files for maintainability.
