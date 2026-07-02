// Shared constants & content data for the TRUVYNEX landing page.
export const COMPANY = {
  name: "TRUVYNEX PRIVATE LIMITED",
  short: "TRUVYNEX",
  tagline: "Building The Future Through Innovation",
  phone: "8400959500",
  phoneE164: "+918400959500",
  email: "truvynex@gmail.com",
  address: {
    line1: "SIDHI VINAYAK AVENUE",
    line2: "Bistan Road, Near Nahar",
    city: "Khargone",
    state: "Madhya Pradesh",
    pin: "451001",
  },
  legal: {
    cin: "U86900MP2025PTC079176",
    gst: "23AAMCT3123E1ZP",
    pan: "AAMCT3123E",
    tan: "BPLT04710G",
    dpiit: "DIPP233112",
  },
  profilePdf: "/truvynex-company-profile.pdf",
  corporateVideo: "https://www.youtube.com/embed/B8PyJmRqx00", // Become a Strategic Working Partner
  googleBusinessUrl: "https://share.google/vsBvq7jgOP9Qau6lX",
  googleWriteReviewUrl: "https://share.google/vsBvq7jgOP9Qau6lX",
};

export const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Brands", href: "#brands" },
  { label: "Partner", href: "#partner" },
  { label: "Projects", href: "#projects" },
  { label: "Founder", href: "#founder" },
  { label: "Media", href: "#media" },
  { label: "Reviews", href: "#google-reviews" },
  { label: "FAQ", href: "#faq" },
  { label: "Contact", href: "#contact" },
];

export const HERO_VIDEO =
  "https://assets.mixkit.co/videos/preview/mixkit-business-people-walking-in-a-modern-building-4266-large.mp4";
export const HERO_POSTER =
  "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?w=1920&q=80&auto=format&fit=crop";

export const TRUST_CARDS = [
  { title: "Private Limited Company", note: "Registered under Companies Act, 2013", icon: "Building2" },
  { title: "Startup India Recognized", note: "DPIIT Certificate DIPP233112", icon: "Award" },
  { title: "Registered Company", note: "CIN U86900MP2025PTC079176", icon: "ShieldCheck" },
  { title: "Healthcare Innovation", note: "Micro Clinics · Diagnostics · Pharmacy", icon: "HeartPulse" },
  { title: "Education Technology", note: "AI · Robotics · STREAM · Drone", icon: "GraduationCap" },
  { title: "AI Solutions", note: "Applied intelligence for real businesses", icon: "Cpu" },
  { title: "Technology Driven", note: "Cloud, Mobile, Data & Automation", icon: "Zap" },
  { title: "Business Support", note: "Dedicated Relationship Manager", icon: "Headphones" },
];

export const BRANDS = [
  {
    id: "help24",
    name: "HELP24",
    subtitle: "Digital Healthcare Platform",
    tagline: "Health Memberships · Tele-consultation · Preventive Care",
    desc: "A digital front door for households — unlimited tele-consultations, discounted diagnostics, pharmacy and preventive care under one annual membership.",
    features: ["Family health memberships", "Doctor tele-consultation network", "Discounted diagnostics & pharmacy"],
    image: "https://images.pexels.com/photos/7089401/pexels-photo-7089401.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=900&w=1400",
    video: "B8PyJmRqx00",
    accent: "from-[#0A192F] to-[#112240]",
  },
  {
    id: "healme",
    name: "HealMe Micro Clinic",
    subtitle: "Diagnostics · Pharmacy · Doctor Consultation",
    tagline: "AI-Driven Neighbourhood Healthcare",
    desc: "Integrated neighbourhood micro-clinics with diagnostics, in-clinic pharmacy and on-demand doctor consultation — powered by an AI-driven operating platform.",
    features: ["Neighbourhood micro clinics", "Integrated diagnostics & pharmacy", "AI-assisted triage & records"],
    image: "https://images.pexels.com/photos/7789616/pexels-photo-7789616.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=900&w=1400",
    video: "XtunCRx-1vQ",
    accent: "from-[#0A192F] to-[#1B2E4F]",
  },
  {
    id: "nexailab",
    name: "NexAILab",
    subtitle: "AI · Robotics · Coding · Drone · STREAM",
    tagline: "Future Skills for the Next Generation",
    desc: "Future-ready school programmes and public workshops in AI, robotics, drones, coding and STREAM — with trained mentors and hands-on labs.",
    features: ["AI, Robotics, Coding & Drone", "School curriculum partnerships", "Trained mentors + labs"],
    image: "https://images.unsplash.com/photo-1655393001768-d946c97d6fd1?crop=entropy&cs=srgb&fm=jpg&w=1400&q=80",
    video: "qrVidGDFsgM",
    accent: "from-[#112240] to-[#0A192F]",
  },
];

export const PARTNERSHIP_BENEFITS = [
  { title: "Exclusive Territory", desc: "Protected market rights in your city / district.", icon: "MapPin" },
  { title: "Business Opportunity", desc: "Enter high-growth Healthcare, AI & EdTech sectors.", icon: "TrendingUp" },
  { title: "Technology Support", desc: "Ready platforms, cloud, apps and integrations.", icon: "ServerCog" },
  { title: "Marketing Support", desc: "Meta ads, creatives, campaigns and lead funnels.", icon: "Megaphone" },
  { title: "Training & Onboarding", desc: "Structured playbooks, product & sales training.", icon: "BookOpen" },
  { title: "Dedicated Manager", desc: "A relationship manager assigned to your business.", icon: "UserRoundCog" },
  { title: "Long Term Growth", desc: "Multi-year partnership with expansion roadmap.", icon: "LineChart" },
  { title: "Multiple Revenue Models", desc: "Recurring, transactional and service revenue.", icon: "Coins" },
];

export const INVESTMENT_TIERS = [
  { amount: "₹3 Lakh", tag: "Starter", features: ["Single brand access", "Home-city rights", "Digital toolkit", "Onboarding training"] },
  { amount: "₹5 Lakh", tag: "Essential", features: ["Priority territory", "Marketing kit", "Product training", "Dedicated support"] },
  { amount: "₹7 Lakh", tag: "Growth", features: ["Micro clinic starter", "Local ad budget", "Assisted hiring", "Quarterly review"] },
  { amount: "₹10 Lakh", tag: "Advanced", features: ["Multi-brand access", "Extended territory", "Field launch team", "Performance dashboard"] },
  { amount: "₹15 Lakh", tag: "Premium", featured: true, features: ["City-level partnership", "Full brand suite", "Co-branded campaigns", "Executive relationship manager"] },
  { amount: "₹20 Lakh", tag: "Elite", features: ["District exclusivity", "Talent placement", "Priority tech roadmap", "Board-level review"] },
  { amount: "₹25 Lakh", tag: "Signature", features: ["Regional master partner", "Investor introductions", "Custom expansion plan", "Founders' circle access"] },
];

export const GALLERY = [
  { cat: "Clinics", url: "https://images.pexels.com/photos/7789616/pexels-photo-7789616.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=900&w=1400", alt: "Modern examination room" },
  { cat: "Healthcare", url: "https://images.pexels.com/photos/7089401/pexels-photo-7089401.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=900&w=1400", alt: "Doctor with tablet" },
  { cat: "AI Labs", url: "https://images.unsplash.com/photo-1655393001768-d946c97d6fd1?w=1400&q=80", alt: "Robotics arm in lab" },
  { cat: "Training", url: "https://images.pexels.com/photos/8423020/pexels-photo-8423020.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=900&w=1400", alt: "Teacher with students" },
  { cat: "Meetings", url: "https://images.pexels.com/photos/8761299/pexels-photo-8761299.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=900&w=1400", alt: "Corporate meeting room" },
  { cat: "Schools", url: "https://images.unsplash.com/photo-1523240795612-9a054b0db644?w=1400&q=80", alt: "Modern classroom" },
  { cat: "Events", url: "https://images.pexels.com/photos/29708240/pexels-photo-29708240.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=900&w=1400", alt: "Corporate event stage" },
  { cat: "Healthcare", url: "https://images.pexels.com/photos/7789603/pexels-photo-7789603.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=900&w=1400", alt: "Contemporary medical office" },
];

export const MEDIA_VIDEOS = [
  { id: "B8PyJmRqx00", title: "Become a Strategic Working Partner", type: "Strategic Partner", desc: "Founder-led walkthrough of the Truvynex Strategic Partner programme — territory, technology, marketing and long-term growth.", thumb: "https://img.youtube.com/vi/B8PyJmRqx00/maxresdefault.jpg" },
  { id: "XtunCRx-1vQ", title: "Future of Smart School Healthcare in India", type: "Healthcare", desc: "A closer look at how NexAILab & HealMe bring preventive healthcare and future skills together for schools.", thumb: "https://img.youtube.com/vi/XtunCRx-1vQ/maxresdefault.jpg" },
  { id: "qrVidGDFsgM", title: "News Media Coverage", type: "News", desc: "Truvynex Private Limited featured in the news for its work across healthcare, AI and education.", thumb: "https://img.youtube.com/vi/qrVidGDFsgM/hqdefault.jpg" },
];

export const TESTIMONIALS = [
  { name: "Dr. Rakesh Patil", role: "Strategic Partner · Pune", quote: "The partnership frameworks and marketing engine helped us open two HealMe clinics within six months. Truvynex feels less like a franchisor and more like a co-founder.", stars: 5 },
  { name: "Ankita Verma", role: "NexAILab Partner · Indore", quote: "Schools in our region are asking for future-ready programs. NexAILab gave us the curriculum, hardware and trainer network from day one.", stars: 5 },
  { name: "Suresh Iyer", role: "HELP24 Partner · Nashik", quote: "Recurring health memberships changed our unit economics. The tech and support team is genuinely world class.", stars: 5 },
];

export const FAQS = [
  { q: "Who can become a Strategic Partner?", a: "Motivated entrepreneurs, professionals, and existing business owners with strong local networks in healthcare, education or technology sectors. Prior industry experience is a plus but not mandatory — we train and mentor every partner." },
  { q: "What is the minimum investment?", a: "Strategic partnerships start from ₹3 Lakh (Starter tier) and go up to ₹25 Lakh (Signature tier). Higher tiers unlock exclusive territories, multi-brand access and priority support." },
  { q: "Do I get an exclusive territory?", a: "Yes. Depending on your investment tier, you receive protected rights across a city, district or region. This ensures your growth is not diluted by competing partners." },
  { q: "What kind of support will I receive?", a: "You get technology platforms, marketing campaigns (Meta, Google, local), sales playbooks, product training, a dedicated relationship manager, and periodic business reviews." },
  { q: "How soon can I launch operations?", a: "Most partners go live within 30–60 days of onboarding, depending on the brand and location readiness." },
  { q: "Is Truvynex Startup India recognized?", a: "Yes. Truvynex Private Limited is DPIIT-recognized under the Startup India programme (Certificate DIPP233112) and is a registered Private Limited Company (CIN U86900MP2025PTC079176)." },
  { q: "Which brands can I choose from?", a: "You can partner with any of our three flagship brands — HELP24 (digital healthcare membership), HealMe Micro Clinic (diagnostics, pharmacy, doctor consultation) or NexAILab (AI, robotics, coding and drone education). Higher tiers allow multi-brand partnerships." },
  { q: "What are the revenue models?", a: "Depending on the brand, revenue comes from recurring memberships, per-transaction consultation and diagnostics, school licensing fees, workshop and training programs, and value-added services." },
  { q: "Will Truvynex help with marketing?", a: "Yes. Every partner receives a launch marketing kit, local Facebook and Instagram Meta ad campaigns, creatives, landing pages and a lead-funnel dashboard managed by our central marketing team." },
  { q: "Is training provided?", a: "Absolutely. Structured product, sales and operations training is delivered in-person at our regional hubs and online through our LMS. Refresher sessions are conducted every quarter." },
  { q: "What is the agreement duration?", a: "Standard strategic partnership agreements are for 5 years, renewable on mutually acceptable terms. Longer commitments unlock deeper territory rights and better commercials." },
  { q: "Are there any recurring fees?", a: "There is a modest annual technology and brand support fee that keeps your platforms, marketing engine and training curriculum continuously updated. Full commercials are shared during onboarding." },
  { q: "Can I run this business alongside my existing profession?", a: "Yes, many of our partners are practising doctors, educators or business owners who bring on a small operations team. We provide playbooks that work with a lean, part-time promoter model." },
  { q: "Is the investment refundable?", a: "The investment funds your brand rights, technology, training and launch marketing — so it is not refundable. However, partnership agreements include clear performance milestones and support commitments from our side." },
  { q: "How do I get started?", a: "Fill the Strategic Partner enquiry form on this page. Our business consultant will call you within 24 hours to share the full business plan, unit economics, and next steps for a location-specific proposal." },
];

/* ---------- Part 2 additions ---------- */

export const WHY_CHOOSE = [
  { title: "Innovation Since 2022", desc: "Three years of building future-first ventures in health, AI and education.", icon: "Lightbulb" },
  { title: "Startup India Recognized", desc: "DPIIT-certified under the Startup India programme (DIPP233112).", icon: "Award" },
  { title: "Technology Driven Company", desc: "Cloud, mobile, AI and automation baked into every brand we own.", icon: "Cpu" },
  { title: "Premium Business Support", desc: "Concierge-grade onboarding, launch and post-launch success support.", icon: "Headphones" },
  { title: "Multiple Revenue Opportunities", desc: "Recurring, transactional and service revenue across every brand.", icon: "Coins" },
  { title: "Long Term Growth", desc: "5-year partnership agreements with a clear multi-year expansion roadmap.", icon: "LineChart" },
  { title: "Professional Training", desc: "Structured product, sales, operations and leadership training programmes.", icon: "GraduationCap" },
  { title: "Marketing Support", desc: "Meta ads, creatives, funnels and a live partner dashboard from day one.", icon: "Megaphone" },
  { title: "Dedicated Business Team", desc: "A relationship manager and success pod assigned exclusively to your city.", icon: "UsersRound" },
  { title: "Fast Growing Ecosystem", desc: "Join a network of ambitious partners scaling across Bharat every quarter.", icon: "Rocket" },
];

export const JOURNEY = [
  { year: "2022", title: "Innovation Journey Started", desc: "Founders begin research on future-ready business models for tier-2 & tier-3 India." },
  { year: "2023", title: "Research & Product Development", desc: "Product blueprints for HELP24, HealMe and NexAILab drafted and tested with early users." },
  { year: "2024", title: "Healthcare Solutions", desc: "Pilot micro clinics and digital health memberships launched in Madhya Pradesh." },
  { year: "2024", title: "Education Technology", desc: "NexAILab curriculum piloted with schools for AI, Robotics, Coding and Drone programmes." },
  { year: "2025", title: "Artificial Intelligence Solutions", desc: "AI capabilities extended across healthcare triage, learning outcomes and partner analytics." },
  { year: "2025", title: "Strategic Partnerships", desc: "Truvynex Private Limited incorporated. Formal Strategic Partner programme goes live." },
  { year: "2026", title: "National Expansion", desc: "Scaling into 50+ cities with an expanded partner ecosystem and multi-brand roll-out." },
];

export const GOOGLE_REVIEWS = [
  { name: "Dr. Rakesh Patil", role: "Strategic Partner · Pune", stars: 5, quote: "Truvynex operates like a co-founder. Their onboarding, tech and marketing playbooks are the reason we opened two HealMe clinics in six months." },
  { name: "Ankita Verma", role: "NexAILab Partner · Indore", stars: 5, quote: "Schools in our district actively demand NexAILab now. The curriculum, hardware and trainer network gave us instant credibility." },
  { name: "Suresh Iyer", role: "HELP24 Partner · Nashik", stars: 5, quote: "Recurring memberships changed our unit economics. Support is world-class and the tech just works." },
  { name: "Fatima Sheikh", role: "Investor · Bhopal", stars: 5, quote: "Truvynex leadership is exceptionally sharp on unit economics and long-term thinking. Genuinely a rare find in the Indian franchise space." },
  { name: "Rohit Deshmukh", role: "District Partner · Jalgaon", stars: 5, quote: "From lead generation to closing, everything is systemised. My team feels like an extension of the Truvynex central office." },
  { name: "Priya Kulkarni", role: "Strategic Partner · Ratlam", stars: 5, quote: "The dedicated relationship manager is a game changer. Weekly reviews keep us laser-focused on the right metrics." },
];

export const PLANNING_OPTIONS = ["Immediately", "Within 30 Days", "Within 3 Months", "Within 6 Months", "Just Exploring"];
export const INTEREST_OPTIONS = ["HELP24", "HealMe Micro Clinic", "NexAILab", "Strategic Partner", "General Enquiry"];
export const INVESTMENT_OPTIONS = ["₹3 Lakhs", "₹5 Lakhs", "₹7 Lakhs", "₹10 Lakhs", "₹15 Lakhs", "₹20 Lakhs", "₹25 Lakhs"];
export const OCCUPATION_OPTIONS = ["Business Owner", "Doctor", "Hospital", "School Management", "Investor", "Working Professional", "Distributor", "Entrepreneur", "Other"];

export const PROJECTS = [
  {
    title: "Healthcare Technology",
    tag: "Health · Tech",
    desc: "Cloud-first EMR, e-prescriptions, tele-consultation, diagnostics integration and family health memberships — engineered for the Indian primary-care market.",
    image: "https://images.pexels.com/photos/7089401/pexels-photo-7089401.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=900&w=1400",
  },
  {
    title: "Digital Healthcare",
    tag: "HELP24",
    desc: "A digital front door for households: unlimited tele-consults, discounted diagnostics, pharmacy and preventive care under one membership.",
    image: "https://images.pexels.com/photos/7768694/pexels-photo-7768694.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=900&w=1400",
  },
  {
    title: "Smart School Healthcare",
    tag: "HealMe × Schools",
    desc: "On-campus screening, digital health records for every student and rapid referral pathways — bringing preventive care into every classroom.",
    image: "https://images.pexels.com/photos/8613089/pexels-photo-8613089.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=900&w=1400",
  },
  {
    title: "Artificial Intelligence",
    tag: "NexAILab · Applied AI",
    desc: "Practical AI programmes — computer vision, generative AI, robotics and drone technology — designed for real Indian students and businesses.",
    image: "https://images.unsplash.com/photo-1655393001768-d946c97d6fd1?w=1400&q=80",
  },
  {
    title: "Education Innovation",
    tag: "STREAM · Coding · Robotics",
    desc: "Future-ready curriculum for schools: coding, robotics, drones and STREAM — delivered with trained mentors and hands-on labs.",
    image: "https://images.pexels.com/photos/8423020/pexels-photo-8423020.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=900&w=1400",
  },
  {
    title: "Future Expansion",
    tag: "National Roll-out",
    desc: "A structured expansion plan into 50+ Indian cities via city-level Strategic Working Partners — with exclusive territories and long-term growth.",
    image: "https://images.pexels.com/photos/17485706/pexels-photo-17485706.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=900&w=1400",
  },
];

export const FOUNDER = {
  name: "The Founder",
  title: "Founder & Managing Director, TRUVYNEX PRIVATE LIMITED",
  // Replaceable — drop your final founder photo at /app/frontend/public/founder-photo.jpg (any resolution; layout is fixed 4:5 aspect ratio)
  photo: "/founder-photo.jpg",
  paragraphs: [
    "When we started Truvynex in 2022, our conviction was simple — the next decade of Indian growth will be built not in the metros, but in the tier-2 and tier-3 cities where ambitious business owners are ready to build tomorrow's healthcare, artificial intelligence and education ecosystems.",
    "Truvynex Private Limited is a technology-driven, Startup India recognised (DPIIT DIPP233112) enterprise. We have spent four years quietly building three flagship brands — HELP24, HealMe Micro Clinic and NexAILab — and refining an operating system that our Strategic Working Partners can adopt from day one.",
    "Our promise to every partner is straightforward: long-term partnership, complete transparency, structured training and a genuinely shared journey. If you're an entrepreneur, healthcare professional, school owner or investor who believes India's next chapter deserves world-class execution — we would love to build it with you.",
  ],
};
