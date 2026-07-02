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
- ✅ Backend `/api/leads` POST/GET with expanded schema (name, phone, email, city, address, profession, company, investment, planning, interest, message, agreement, source). Response includes `whatsapp_url` and `email_sent` flag.
- ✅ Emergent Resend integration (HTML email to truvynex@gmail.com on new lead).
- ✅ Hidden WhatsApp number in `.env` (WHATSAPP_NUMBER=919977770033). Backend builds `wa.me` URL with pre-filled formatted message.
- ✅ Global `EnquiryProvider` React context; single glassmorphic modal reused by ALL CTAs (Header, Hero primary + Download Profile, Why Choose, Investment tiers, Partnership section, Brands, FAQ, Contact, Footer, Floating WhatsApp).
- ✅ Sections built: Hero (video BG), About, Trust bento (8 cards), Why Choose (10 cards), Brands (HELP24/HealMe/NexAILab), Strategic Partnership (8 benefits), Investment (7 tiers ₹3L–₹25L, ₹15L featured), Journey timeline (7 milestones), Gallery masonry with lightbox, Media Center YouTube modal, Testimonials, Google Reviews (6 cards), FAQ (15 items shadcn accordion), Contact with embedded Google Map + Call/Email buttons, Legal footer.
- ✅ SEO: Meta tags, Open Graph, Twitter Card, JSON-LD Organization schema, canonical URL. Meta Pixel + GA snippets commented in `public/index.html` ready to activate with IDs.
- ✅ data-testid coverage across all interactive elements.
- ✅ Testing agent iteration 1: backend 5/5, frontend ~95%. Iteration 2: backend 6/6, frontend 100% critical.

## Backlog (P1)
- Replace hero video with client-provided MP4/YouTube link (currently Mixkit corporate placeholder).
- Replace corporate video YouTube ID with real presentation video.
- Replace media-center YouTube IDs with real ones (currently placeholder).
- Add real Meta Pixel ID + GA Measurement ID in `public/index.html`.
- Provide real Company Profile PDF URL and either wire to enquiry-then-download or direct download (currently opens enquiry modal per user rule).

## Backlog (P2)
- WhatsApp number rotation / A-B routing to multiple consultants.
- Server-side rate limiting on `/api/leads` to prevent form abuse.
- Admin dashboard (`/admin/leads`) with filters, CSV export, note-taking.
- Migrate FastAPI `@app.on_event("shutdown")` to lifespan handlers.

## Next Tasks
1. Activate Meta Pixel + GA once IDs are provided.
2. Deploy and configure custom domain.
3. Provide real brand/company videos & images.
