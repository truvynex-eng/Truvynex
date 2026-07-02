# TRUVYNEX PRIVATE LIMITED — Landing Page PRD

## Original Problem Statement
Premium single-page landing for TRUVYNEX PRIVATE LIMITED to generate Strategic Partner enquiries from Facebook & Instagram Meta Ads. Design must feel more premium than Apple/Stripe/Tesla. White + Navy Blue + Gold Accents, Glassmorphism, Rounded Cards, Soft Shadows, Premium Typography, GSAP/Framer Motion animations, Responsive, SEO/Meta-Pixel/GA ready.

## Core Requirements (static)
- **Single landing page** (no multi-page site).
- Sticky glass header · Hero with corporate background video · About · Trust · Why Choose · Brands · Strategic Partnership · Investment tiers (₹3L–₹25L) · Our Journey timeline · Projects/Gallery lightbox · Media Center YouTube modal · Testimonials · Google Reviews · FAQ (15 items) · Contact with Google Map · Footer with legal (CIN, GSTIN, PAN, TAN, DPIIT).
- **WhatsApp Smart Enquiry System**: floating green button opens a premium glassmorphic popup (never opens WhatsApp directly); on submit, save to MongoDB + email + redirect to hidden WhatsApp `919977770033` with a generated message. Number must never appear in the public DOM.
- **Every CTA on the page** (Become Strategic Partner, Apply Now, Contact Us, Download Company Profile, Talk To Expert, Get Proposal, Business Opportunity, floating button) must open the same enquiry popup.
- Enquiry fields: Full Name*, Mobile*, Email, City*, Complete Address*, Current Profession*, Company, Investment Capacity* (₹3–₹25L), Planning To Start*, Interested In* (HELP24, HealMe, NexAILab, Strategic Partner), Message, Agreement checkbox.

## User Personas (Meta-Ads target)
- Business owners, entrepreneurs, healthcare professionals, school owners, district partners, corporate partners, investors — primarily tier-2 & tier-3 Indian cities.

## Tech
- Backend: FastAPI + Motor (MongoDB). Emergent-managed Resend for email. `httpx` async client.
- Frontend: React 19, Tailwind, Framer Motion, shadcn/ui (Accordion, Select, Checkbox, Input, Textarea, Label), Sonner toasts, lucide-react icons. Fonts: Cormorant Garamond + Outfit.

## Implemented (2025-12)
- ✅ Backend `/api/leads` POST/GET with expanded schema including `occupation`. Empty-string email is normalised to `None` via Pydantic pre-validator (fix from iteration_3 test). Response includes `whatsapp_url` and `email_sent`.
- ✅ Emergent Resend integration for email notifications to truvynex@gmail.com.
- ✅ Hidden WhatsApp `919977770033` in `.env`, never in DOM. Backend builds `wa.me` URL with formatted enquiry message.
- ✅ **Smart Eligibility Checker** (2-step modal): Step 1 asks Investment / Occupation / Planning → Step 2 opens Main Enquiry Form pre-filled with those answers as summary chips.
- ✅ Every CTA (Header, Hero primary + Watch Corporate Video + Download Company Profile, Why Choose, Brands Learn More + Business Opportunity, Investment tiers, Partnership, Projects Learn More, Founder Partner With Us, FAQ, Contact, Footer, Floating Book Consultation, Floating WhatsApp) opens the eligibility popup. Only floating "Call Now" is a native `tel:` link.
- ✅ On submit: MongoDB write + email notification + **auto-download `/truvynex-company-profile.pdf`** + **open WhatsApp** in a new tab with formatted enquiry message.
- ✅ Sections: Hero, About, Trust, **Why Choose (10 glass cards)**, Brands (3 cards w/ Watch Video + Learn More + Business Opportunity), Strategic Partnership, Investment tiers (₹3L–₹25L), Journey timeline, **Real Projects (6 cards, no Gallery)**, **Founder Message (photo + quote + signature)**, Media Center (3 REAL YouTube videos: B8PyJmRqx00, XtunCRx-1vQ, qrVidGDFsgM), Testimonials, **Google Reviews (Google logo + 4.9/5 + View All / Write A Review buttons linking to share.google/vsBvq7jgOP9Qau6lX)**, FAQ (15 questions), Contact with embedded Google Map, Footer with legal IDs.
- ✅ Floating dock (bottom-right): Call Now (tel:), Book Consultation (opens enquiry), WhatsApp "Chat With Consultant" (opens enquiry — never opens WhatsApp directly).
- ✅ SEO: Meta tags, Open Graph, Twitter Card, JSON-LD Organization schema. Meta Pixel + GA snippets commented in `public/index.html` ready to activate.
- ✅ Media modal: Escape key + backdrop click both close.
- ✅ Testing: iteration_1 backend 5/5, iteration_2 backend 6/6 + frontend 100%, iteration_3 backend 9/9 + frontend 100% after empty-email fix.

## Backlog (P1)
- Replace `/founder-photo.jpg` with real founder headshot (any resolution — layout is fixed 4:5).
- Replace `/truvynex-company-profile.pdf` with the real Company Profile PDF (same path, no code change).
- Set real IDs in `/app/frontend/.env`:
  - `REACT_APP_META_PIXEL_ID=<pixel-id>`
  - `REACT_APP_GA_MEASUREMENT_ID=G-XXXXXXXXXX`
- Set backend env for server-side Meta Conversion API:
  - `META_PIXEL_ID=<pixel-id>` and `META_CONVERSION_API_TOKEN=<capi-token>` in `/app/backend/.env`
- Replace hero video with client-provided MP4 or YouTube link (currently Mixkit corporate placeholder).

## Deployment Ready
- ✅ SEO — full meta tags, Schema.org Organization + WebSite JSON-LD, canonical, robots meta
- ✅ Open Graph + Twitter Card
- ✅ `robots.txt` (points to /sitemap.xml)
- ✅ `sitemap.xml`
- ✅ `favicon.svg` + `manifest.json`
- ✅ Lazy loading on YouTube iframe + Google Map + all `<img>` tags
- ✅ Meta Pixel + Google Analytics — env-driven loader (`/src/pages/Analytics.jsx`), zero requests when env is placeholder
- ✅ Meta Conversion API — server-side stub in `_send_meta_capi_lead`, silently no-ops until token set
- ✅ trackLead() fires fbq('Lead') + gtag('generate_lead') on successful submit

## Backlog (P2)
- WhatsApp number rotation / A-B routing to multiple consultants.
- Server-side rate limiting on `/api/leads` to prevent form abuse.
- Admin dashboard (`/admin/leads`) with filters, CSV export, note-taking.
- Migrate FastAPI `@app.on_event("shutdown")` to lifespan handlers.

## Next Tasks
1. Activate Meta Pixel + GA once IDs are provided.
2. Deploy and configure custom domain.
3. Provide real brand/company videos & images.
